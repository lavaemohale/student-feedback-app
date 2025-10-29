import { useState } from "react";

export default function FeedbackForm({ onSubmitSuccess }) {
  const [form, setForm] = useState({ studentName: "", courseCode: "", comments: "", rating: 1 });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      alert("Feedback submitted!");
      setForm({ studentName: "", courseCode: "", comments: "", rating: 1 });
      if (onSubmitSuccess) onSubmitSuccess(); 
    } else {
      alert("Error submitting feedback");
    }
  };

  return (
    <div className="page">
      <div className="form-container">
        <form onSubmit={handleSubmit} className="feedback-form">
          <h2>Submit Feedback</h2>
          <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="Student Name" required />
          <input name="courseCode" value={form.courseCode} onChange={handleChange} placeholder="Course Code" required />
          <textarea name="comments" value={form.comments} onChange={handleChange} placeholder="Comments" required />
          <label>Rating (1–5)</label>
          <input type="number" name="rating" value={form.rating} onChange={handleChange} min="1" max="5" required />
          <button type="submit" className="btn-primary">Submit</button>
        </form>
      </div>
    </div>
  );
}
