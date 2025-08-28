import React from "react";

export default function CandidateCard({ candidate }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-indigo-700">{candidate.name || "Unnamed"}</h3>
          <div className="text-sm text-slate-600">{candidate.email}</div>
        </div>
        <div className="text-sm text-slate-500">{candidate.experience} yrs • {candidate.location || "N/A"}</div>
      </div>
      <p className="mt-3 text-slate-700 text-sm">Skills: {candidate.skills.join(", ")}</p>
      <p className="mt-2 text-xs text-slate-500">Education: {candidate.education.join(" | ")}</p>
    </div>
  );
}
