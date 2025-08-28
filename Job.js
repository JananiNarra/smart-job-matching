import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
  title: String,
  company: String,
  description: String,
  location: String,
  skills: { type: [String], default: [] },
  experience: { type: Number, default: 0 },
    salary: { type: Number, default: null }, 
  remote: { type: Boolean, default: false },
  embedding: { type: [Number], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Job", JobSchema);
