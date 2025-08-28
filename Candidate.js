// In your models/Candidate.js, make sure you have:
import mongoose from "mongoose";

const CandidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,  // ✅ Make sure this exists
  skills: { type: [String], default: [] },
  education: { type: [String], default: [] },
  experience: {
    type: String,
    default: ""
  },
  resumeText: String,
  resumeUrl: String,
  embedding: { type: [Number], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Candidate", CandidateSchema);