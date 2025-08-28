import express from "express";
import upload from "../middleware/upload.js";
import { 
  uploadResume, 
  extractResumeData, 
  getCandidates, 
  searchCandidates,
  saveCandidate  // ✅ new controller
} from "../controllers/candidateController.js";

const router = express.Router();

// Automatically save uploaded resume
router.post("/upload", upload.single("file"), uploadResume);

// Extract only (no DB save)
router.post("/extract", upload.single("file"), extractResumeData);

// Save candidate manually (AddCandidate form submit)
router.post("/", upload.single("file"), saveCandidate);

router.get("/", getCandidates);
router.post("/search", searchCandidates);

export default router;
