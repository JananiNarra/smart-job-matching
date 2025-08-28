import React, { useState } from "react";
import { extractResumeData, saveCandidate } from "../services/candidateService";

export default function AddCandidate() {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [msg, setMsg] = useState("");

  // Extract data from resume (does NOT save)
  const handleFileChange = async (e) => {
    const uploadedFile = e.target.files[0];
    if (!uploadedFile) return;

    setFile(uploadedFile);
    setMsg("Extracting data...");

    const formData = new FormData();
    formData.append("file", uploadedFile);

    try {
      const res = await extractResumeData(formData); // extract only
      if (res.data.success) {
        const candidate = res.data.candidate;
        setName(candidate.name || "");
        setEmail(candidate.email || "");
        setPhone(candidate.phone || "");
        setLocation(candidate.location || "");
        setSkills(candidate.skills?.join(", ") || "");
        setExperience(candidate.experience || "");
        setEducation(candidate.education?.join(" | ") || "");
        setMsg("Data extracted. Fill remaining fields and click Save!");
      } else {
        setMsg("Failed to extract data");
      }
    } catch (err) {
      console.error(err);
      setMsg("Error extracting data");
    }
  };

  // Save candidate to DB on button click
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("Saving candidate...");

    try {
      const res = await saveCandidate({
        name,
        email,
        phone,
        location,
        skills,
        experience,
        education,
        file
      });

      if (res.data.success) {
        setMsg("Candidate saved successfully!");
        // Optionally clear form after saving
        setFile(null);
        setName("");
        setEmail("");
        setPhone("");
        setLocation("");
        setSkills("");
        setExperience("");
        setEducation("");
      } else {
        setMsg("Failed to save candidate");
      }
    } catch (err) {
      console.error(err);
      setMsg("Error saving candidate");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Add Candidate</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Upload Resume (PDF/DOCX)</label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
        />
        <p className="text-sm text-gray-500 mt-1">{msg}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Experience (years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          placeholder="Education"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded"
        >
          Save Candidate
        </button>
      </form>
    </div>
  );
}
