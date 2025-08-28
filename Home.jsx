import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 py-16">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-700 leading-tight">
            Smart Job Matching with AI
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            Connect the right candidates with the right jobs using semantic AI
            and intelligent filtering. Hire smarter. Find opportunities faster.
          </p>
          <div className="mt-8 flex gap-4">
            <Link
              to="/post-job"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md transition"
            >
              Post a Job
            </Link>
            <Link
              to="/upload-resume"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
            >
              Upload Resume
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-8 md:px-20">
        <h2 className="text-3xl font-bold text-center text-gray-800">
          Why Choose Our Platform?
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-indigo-50">
            <h3 className="text-xl font-semibold text-indigo-700">
              AI-Powered Search
            </h3>
            <p className="mt-3 text-gray-600">
              Get precise candidate-job matches using semantic AI and vector
              search technology.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-blue-50">
            <h3 className="text-xl font-semibold text-blue-700">
              Resume Auto-fill
            </h3>
            <p className="mt-3 text-gray-600">
              Upload resumes and automatically extract name, skills, education,
              and experience.
            </p>
          </div>

          <div className="p-6 rounded-xl shadow hover:shadow-lg transition bg-green-50">
            <h3 className="text-xl font-semibold text-green-700">
              Smart Filters
            </h3>
            <p className="mt-3 text-gray-600">
              Search by skills, location, education, or experience with
              user-friendly filters.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-8 md:px-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center rounded-t-3xl shadow-lg">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to Discover the Best Matches?
        </h2>
        <p className="mt-4 text-lg">
          Join recruiters and job seekers who already trust our AI-powered
          platform.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            to="/post-job"
            className="px-6 py-3 bg-white text-indigo-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
          >
            Post a Job
          </Link>
          <Link
            to="/upload-resume"
            className="px-6 py-3 bg-indigo-900 font-semibold rounded-lg shadow hover:bg-indigo-800 transition"
          >
            Upload Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
