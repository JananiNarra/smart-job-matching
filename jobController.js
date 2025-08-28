import Job from "../models/Job.js";
import { getEmbedding, cosineSimilarity } from "../utils/embeddings.js";

/**
 * Post a new job — automatically compute embedding for title+description+skills
 */
export const postJob = async (req, res) => {
  try {
    const { title, company, description, location, skills, experience, salary, remote } = req.body;
    if (!title || !description) return res.status(400).json({ message: "title and description required" });

    const embedText = `${title}\n${company || ""}\nSkills: ${Array.isArray(skills) ? skills.join(", ") : skills}\n\n${description}`;
    const embedding = await getEmbedding(embedText);

    const job = new Job({
      title,
      company,
      description,
      location,
      skills: Array.isArray(skills) ? skills : skills ? skills.split(",").map(s => s.trim()) : [],
      experience: experience ? Number(experience) : 0,
       salary: salary && !isNaN(Number(salary)) ? Number(salary) : null,
      remote: remote === true || remote === "true",
      embedding
    });
    await job.save();
    res.json({ success: true, job });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * Search jobs semantically + apply filters (location, skills, experience, salary, remote)
 * Request body: { query: "text" }
 */
export const searchJobs = async (req, res) => {
  try {
    const query = String(req.body.query || "").trim().toLowerCase();
    if (!query) return res.json([]);

    const queryWords = query.split(/\s+/);

    // Fetch all jobs
    const allJobs = await Job.find({ embedding: { $exists: true, $ne: [] } });

    // Generate embedding for semantic similarity
    const queryEmbedding = await getEmbedding(query);

    // Score jobs
    const scored = allJobs.map(job => {
      let score = cosineSimilarity(queryEmbedding, job.embedding);

      // ✅ Strong skill match
      if (job.skills?.some(skill => 
          queryWords.some(q => skill.toLowerCase().includes(q))
      )) {
        score += 1.0; // strong boost
      }

      // ✅ Strong title match
      if (queryWords.some(q => job.title?.toLowerCase().includes(q))) {
        score += 0.7;
      }

      // ✅ Location match
      if (job.location && queryWords.some(q => job.location.toLowerCase().includes(q))) {
        score += 1.2; // very strong for location
      }

      return { ...job.toObject(), score };
    });

    // Sort by score
    scored.sort((a, b) => b.score - a.score);

    // ✅ Now strictly filter: only keep those with score above threshold
    const finalResults = scored.filter(j => j.score > 0.3);

    res.json(finalResults);
  } catch (err) {
    console.error("Semantic + filtered search error:", err);
    res.status(500).json({ message: err.message });
  }
};
