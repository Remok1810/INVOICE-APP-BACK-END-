import express from "express";
import { v4 as uuidv4 } from "uuid";

const router = express.Router();

// Temporary in-memory storage
let wiproReports = [];
let tcsReports = [];

// GET Wipro reports
router.get("/wipro", (req, res) => {
  res.json(wiproReports);
});

// GET TCS reports
router.get("/tcs", (req, res) => {
  res.json(tcsReports);
});

// POST Wipro report
router.post("/wipro", (req, res) => {
  const report = { id: uuidv4(), ...req.body };
  wiproReports.push(report);
  res.status(201).json(report);
});

// POST TCS report
router.post("/tcs", (req, res) => {
  const report = { id: uuidv4(), ...req.body };
  tcsReports.push(report);
  res.status(201).json(report);
});

// DELETE Wipro
router.delete("/wipro", (req, res) => {
  wiproReports = [];
  res.json({ message: "All Wipro reports deleted" });
});

// DELETE TCS
router.delete("/tcs", (req, res) => {
  tcsReports = [];
  res.json({ message: "All TCS reports deleted" });
});

export default router;
