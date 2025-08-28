import React, { useState } from "react";
import { uploadResume } from "../services/candidateService";

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [candidate, setCandidate] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return setMsg("Select a file first");
    const fd = new FormData();
    fd.append("file", file);
    setMsg("Uploading...");
    try {
      const res = await uploadResume(fd);
      setCandidate(res.data.candidate);
      setMsg("Uploaded & parsed successfully");
    } catch (err) {
      console.error(err);
      setMsg("Upload failed");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-indigo-700">Upload Resume</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input type="file" accept=".pdf,.docx,.doc,.txt" onChange={e => setFile(e.target.files[0])} />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Upload</button>
      </form>
      <div className="mt-4 text-sm text-slate-600">{msg}</div>

      {candidate && (
        <div className="mt-6">
          <h3 className="text-lg font-medium">{candidate.name}</h3>
          <div className="text-sm text-slate-700">Email: {candidate.email} • Phone: {candidate.phone}</div>
          <div className="mt-2">Skills: {candidate.skills.join(", ")}</div>
          <div className="mt-1">Experience: {candidate.experience} yrs</div>
          <div className="mt-1">Education: {candidate.education.join(" | ")}</div>
        </div>
      )}
    </div>
  );
}
