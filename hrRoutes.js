
const express = require("express");
const Candidate = require("../models/Candidate");
const Job = require("../models/Job");
const router = express.Router();

// Add candidate
router.post("/candidates", async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.json(candidate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all candidates
router.get("/candidates", async (req, res) => {
  const candidates = await Candidate.find();
  res.json(candidates);
});

// Add job
router.post("/jobs", async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all jobs
router.get("/jobs", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

module.exports = router;
