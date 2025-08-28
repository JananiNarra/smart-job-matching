import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostJob from "./pages/PostJob";
import UploadResume from "./pages/UploadResume";
import SearchCandidates from "./pages/SearchCandidates";
import SearchJobs from "./pages/SearchJobs";
import AddCandidate from "./pages/AddCandidate"; // adjust path if needed


export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post-job" element={<PostJob />} />
          <Route path="/upload-resume" element={<UploadResume />} />
           <Route path="/add-candidate" element={<AddCandidate />} />
          <Route path="/search-candidates" element={<SearchCandidates />} />
          <Route path="/search-jobs" element={<SearchJobs />} />
        </Routes>
      </div>
    </Router>
  );
}
