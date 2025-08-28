import api from "./api.js"; // your configured axios instance

// Automatically saves resume (UploadResume)
export const uploadResume = (formData) =>
  api.post("/api/candidates/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Extract resume data only (AddCandidate)
export const extractResumeData = (formData) =>
  api.post("/api/candidates/extract", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Save candidate (AddCandidate form submit)
export const saveCandidate = (data) =>
  api.post("/api/candidates", data);

// Get all candidates
export const getCandidates = () => api.get("/api/candidates");

// Search candidates
export const searchCandidates = (body) => api.post("/api/candidates/search", body);
