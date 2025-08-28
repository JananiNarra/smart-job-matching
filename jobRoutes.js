import express from "express";
import { postJob, getJobs, searchJobs } from "../controllers/jobController.js";
const router = express.Router();

router.post("/", postJob);
router.get("/", getJobs);
router.post("/search", searchJobs);

export default router;
