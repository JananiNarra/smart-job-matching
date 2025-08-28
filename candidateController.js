// controllers/candidateController.js
import fs from "fs";
import Candidate from "../models/Candidate.js";
import { extractTextFromFile, parseResumeText } from "../utils/resumeParser.js";
import { getEmbedding } from "../utils/embeddings.js";

// Helper function to calculate cosine similarity between two vectors
const cosineSimilarity = (vecA, vecB) => {
  if (!vecA || !vecB || vecA.length !== vecB.length) {
    return 0;
  }
  
  let dotProduct = 0;
  let magnitudeA = 0;
  let magnitudeB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    magnitudeA += vecA[i] * vecA[i];
    magnitudeB += vecB[i] * vecB[i];
  }
  
  const magnitude = Math.sqrt(magnitudeA) * Math.sqrt(magnitudeB);
  return magnitude === 0 ? 0 : dotProduct / magnitude;
};

export const uploadResume = async (req, res) => {
  console.log("=== UPLOAD RESUME STARTED ===");

  try {
    if (!req.file) {
      console.log("❌ No file uploaded");
      return res.status(400).json({ message: "No file uploaded" });
    }

    console.log("✅ File received:", req.file);

    const filePath = req.file.path; // actual uploaded file path

    // Check if file actually exists on disk
    if (!fs.existsSync(filePath)) {
      console.error("❌ Uploaded file not found on disk:", filePath);
      return res.status(500).json({ message: "Uploaded file not found" });
    }

    // Extract text from uploaded file
    let text;
    try {
      console.log("File path to extract:", filePath);
      text = await extractTextFromFile(filePath);
    } catch (err) {
      console.error("❌ Error in extractTextFromFile:", err.message);
      return res.status(500).json({ message: "Failed to read uploaded file" });
    }

    if (!text || text.trim().length === 0) {
      return res.status(500).json({ message: "No readable text found in resume" });
    }

    // Parse resume
    const parsed = parseResumeText(text);

    // Generate embedding
    const embedText = [
      parsed.name,
      parsed.email,
      parsed.phone,
      parsed.skills.length ? `Skills: ${parsed.skills.join(", ")}` : "",
      parsed.education.length ? `Education: ${parsed.education.join(" | ")}` : "",
      parsed.experience,
      text.slice(0, 4000)
    ].join("\n");

    let embedding = [];
    try {
      embedding = await getEmbedding(embedText);
    } catch (err) {
      console.error("❌ Error in getEmbedding:", err.message);
      return res.status(500).json({ message: "Failed to generate embedding" });
    }

    // Save candidate to database
    const candidate = new Candidate({
      ...parsed,
      resumeText: text,
      resumeUrl: req.file.filename,
      embedding
    });
    await candidate.save();

    console.log("✅ Resume uploaded & saved successfully");
    res.json({ success: true, candidate });

  } catch (err) {
    console.error("=== ERROR OCCURRED ===", err);
    res.status(500).json({ message: "Error processing resume", error: err.message });
  }
};

export const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const searchCandidates = async (req, res) => {
  try {
    const query = String(req.body.query || "").trim().toLowerCase();
    if (!query) return res.json([]);

    // Clean query words (remove quotes, split)
    const queryWords = query.replace(/["']/g, "").split(/\s+/);

    // Fetch all candidates
    const allCandidates = await Candidate.find({});
    if (!allCandidates.length) return res.json([]);

    // Generate embedding for semantic similarity
    let queryEmbedding = [];
    try {
      queryEmbedding = await getEmbedding(query);
    } catch (err) {
      console.error("❌ Error generating query embedding:", err);
    }

    // Score candidates
    const scored = allCandidates.map(candidate => {
      let score = 0;

      // 1️⃣ Semantic similarity
      if (candidate.embedding?.length && queryEmbedding.length) {
        score += cosineSimilarity(queryEmbedding, candidate.embedding);
      }

      // 2️⃣ Exact / normal matches
      // Skills
      if (candidate.skills?.some(skill => queryWords.some(q => skill.toLowerCase().includes(q)))) {
        score += 1.0;
      }

      // Name
      if (candidate.name && queryWords.some(q => candidate.name.toLowerCase().includes(q))) {
        score += 0.8;
      }

      // Experience
      if (candidate.experience && queryWords.some(q => candidate.experience.toLowerCase().includes(q))) {
        score += 0.6;
      }

      // Education
      if (candidate.education?.some(edu => queryWords.some(q => edu.toLowerCase().includes(q)))) {
        score += 0.7;
      }

      // Location
      if (candidate.location && queryWords.some(q => candidate.location.toLowerCase().includes(q))) {
        score += 0.9;
      }

      return { candidate: candidate.toObject(), score };
    });

    // Sort by total score descending
    scored.sort((a, b) => b.score - a.score);

    // Keep candidates with score above threshold
    const finalResults = scored.filter(c => c.score > 0.3);

    console.log("✅ Search completed. Candidates found:", finalResults.length);
    res.json(finalResults);
  } catch (err) {
    console.error("❌ Candidate search error:", err);
    res.status(500).json({ message: "Search failed", error: err.message });
  }
};

export const extractResumeData = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No file uploaded" });

    const filePath = req.file.path;

    if (!fs.existsSync(filePath)) {
      return res.status(500).json({ success: false, message: "Uploaded file not found" });
    }

    const text = await extractTextFromFile(filePath);

    if (!text || text.trim().length === 0) {
      return res.status(500).json({ success: false, message: "No readable text found in resume" });
    }

    const parsed = parseResumeText(text);

    // ❌ DO NOT save to DB here
    res.json({ success: true, candidate: parsed });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error extracting data", error: err.message });
  }
};
export const saveCandidate = async (req, res) => {
  try {
    const { name, email, phone, location, skills, experience, education } = req.body;

    const candidate = new Candidate({
      name,
      email,
      phone,
      location,
      skills: skills ? skills.split(",").map(s => s.trim()) : [],
      experience,
      education: education ? education.split("|").map(e => e.trim()) : [],
      resumeUrl: req.file ? req.file.filename : null,
    });

    await candidate.save();

    res.json({ success: true, candidate });
  } catch (err) {
    console.error("Error saving candidate:", err);
    res.status(500).json({ success: false, message: "Failed to save candidate" });
  }
};