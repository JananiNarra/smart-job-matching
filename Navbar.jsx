import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white p-4 shadow">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">SmartMatch</Link>
        <div className="space-x-4">
          <Link to="/post-job" className="hover:underline">Post Job</Link>
          <Link to="/upload-resume" className="hover:underline">Upload Resume</Link>
           <Link to="/add-candidate" className="btn">
  Add Candidate
</Link>
          <Link to="/search-candidates" className="hover:underline">Search Candidates</Link>
          <Link to="/search-jobs" className="hover:underline">Search Jobs</Link>
        </div>
      </div>
    </nav>
  );
}
