// jobService.js
import axios from "axios";

const API_BASE = "http://localhost:5000/api/jobs";

// ✅ Post a new job
export const postJob = async (jobData) => {
  const response = await axios.post(API_BASE, jobData);
  return response.data;
};

// ✅ Get all jobs
export const getJobs = async () => {
  const response = await axios.get(API_BASE);
  return response.data;
};

export const searchJobs = async (query) => {
  const response = await axios.post(`${API_BASE}/search`, { query: String(query) });
  return Array.isArray(response.data) ? response.data : [];
};