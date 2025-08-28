import React, { useState } from "react";
import { searchCandidates } from "../services/candidateService";
import CandidateCard from "../components/CandidateCard";

export default function SearchCandidates() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [msg, setMsg] = useState("");

  const handleSearch = async () => {
    setMsg("Searching...");
    try {
      const res = await searchCandidates({ query });
      setResults(res.data);
      setMsg("");
    } catch (err) {
      console.error(err);
      setMsg("Search failed");
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <h2 className="text-xl font-semibold text-indigo-700">Search Candidates</h2>
        <div className="mt-3 flex gap-3">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder='e.g., "Python developers in Pune with 3+ years"' className="flex-1 p-3 border rounded" />
          <button onClick={handleSearch} className="px-4 py-2 bg-indigo-600 text-white rounded">Search</button>
        </div>
        <div className="mt-2 text-sm text-slate-600">{msg}</div>
      </div>

      <div className="grid gap-4">
        {results.map(r => <CandidateCard key={r.candidate._id} candidate={r.candidate} />)}
      </div>
    </div>
  );
}
