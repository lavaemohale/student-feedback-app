import express from "express";
import db from "../db.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;
  const sql = "INSERT INTO feedback (studentName, courseCode, comments, rating) VALUES (?, ?, ?, ?)";
  db.query(sql, [studentName, courseCode, comments, rating], err => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Feedback submitted successfully!" });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM feedback", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

router.delete("/:id", (req, res) => {
  const id = req.params.id;

  if (!Number(id)) return res.status(400).json({ error: "Invalid ID" });

  const sql = "DELETE FROM feedback WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Feedback not found" });
    res.json({ message: "Feedback deleted successfully!" });
  });
});

export default router;
