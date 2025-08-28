import React from "react";

export default function JobCard({ job }) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-indigo-700">{job.title}</h3>
          <div className="text-sm text-slate-600">{job.company} • {job.location || "Remote/Unspecified"}</div>
        </div>
        <div className="text-right">
          <div className="text-sm text-slate-500">{job.experience} yrs</div>
          <div className="mt-1 text-sm font-medium text-slate-700">{job.salary ? `${job.salary} LPA` : ""}</div>
        </div>
      </div>
      <p className="mt-3 text-slate-700 text-sm">{job.description.slice(0, 300)}{job.description.length > 300 ? "..." : ""}</p>
      <div className="mt-3 text-xs text-slate-500">Skills: {job.skills.join(", ")}</div>
    </div>
  );
}
