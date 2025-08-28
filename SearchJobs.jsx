import React, { useState } from "react";
import { searchJobs } from "../services/jobService";
import JobCard from "../components/Jobcard";

export default function SearchJobs() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [msg, setMsg] = useState("");

 const handleSearch = async () => {
  if (!query.trim()) return; // ignore empty search
  setMsg("Searching...");
  try {
    const res = await searchJobs(query); // pass string only
    setResults(Array.isArray(res) ? res : []); // ensure array
    setMsg(res.length === 0 ? "No results found" : ""); // show message if no jobs
  } catch (err) {
    console.error("SearchJobs Error:", err);
    setMsg("Search failed");
    setResults([]);
  }
};


  return (
    <div>
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-xl font-semibold text-indigo-700">Search Jobs</h2>
        <div className="mt-3 flex gap-3">
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='e.g., "Remote frontend roles paying 20 LPA"'
            className="flex-1 p-3 border rounded"
          />
          <button
            onClick={handleSearch}
            disabled={msg === "Searching..."} // disable button while searching
            className="px-4 py-2 bg-indigo-600 text-white rounded"
          >
            Search
          </button>
        </div>
        <div className="mt-2 text-sm text-slate-600">{msg}</div>
      </div>

      <div className="grid gap-4">
        {results.map(r => (
          <JobCard key={r.job?._id || r._id} job={r.job || r} />
        ))}
      </div>
    </div>
  );
}
