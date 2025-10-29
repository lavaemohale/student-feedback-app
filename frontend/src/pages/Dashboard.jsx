import { useEffect, useState } from "react";

export default function Dashboard() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbacks = () => {
    setLoading(true);
    fetch("http://localhost:5000/api/feedback")
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(data => setFeedbacks(data))
      .catch(err => {
        console.error("Error fetching feedback:", err);
        alert("Failed to fetch feedbacks: " + err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) return;

    fetch(`http://localhost:5000/api/feedback/${id}`, { method: "DELETE" })
      .then(res => {
        if (!res.ok) throw new Error(`Server responded with ${res.status}`);
        return res.json();
      })
      .then(() => setFeedbacks(prev => prev.filter(f => f.id !== id)))
      .catch(err => {
        console.error("Delete error:", err);
        alert("Delete failed: " + err.message);
      });
  };

  // Calculate overview statistics
  const totalFeedbacks = feedbacks.length;
  const averageRating = totalFeedbacks > 0 
    ? (feedbacks.reduce((sum, f) => sum + Number(f.rating), 0) / totalFeedbacks).toFixed(1)
    : 0;
  const uniqueCourses = [...new Set(feedbacks.map(f => f.courseCode))].length;
  const uniqueStudents = [...new Set(feedbacks.map(f => f.studentName))].length;

  return (
    <div className="page dashboard">
      <div className="dashboard-container">
        <h2>Student Feedback Dashboard</h2>

        {/* Overview Section */}
        <div className="overview-section">
          <h3>Overview</h3>
          <div className="overview-cards">
            <div className="overview-card">
              <div className="overview-value">{totalFeedbacks}</div>
              <div className="overview-label">Total Feedbacks</div>
            </div>
            <div className="overview-card">
              <div className="overview-value">{averageRating}</div>
              <div className="overview-label">Average Rating</div>
            </div>
            <div className="overview-card">
              <div className="overview-value">{uniqueCourses}</div>
              <div className="overview-label">Courses</div>
            </div>
            <div className="overview-card">
              <div className="overview-value">{uniqueStudents}</div>
              <div className="overview-label">Students</div>
            </div>
          </div>
        </div>

        {loading ? (
          <p>Loading feedbacks...</p>
        ) : feedbacks.length === 0 ? (
          <p>No feedback yet.</p>
        ) : (
          <div className="feedback-list horizontal-scroll">
            {feedbacks.map(f => (
              <div key={f.id} className="feedback-card">
                <h3>{f.studentName}</h3>
                <p><strong>Course:</strong> {f.courseCode}</p>
                <p><strong>Comment:</strong> {f.comments}</p>
                <p className="rating"><strong>Rating:</strong> {f.rating}</p>
                <button
                  onClick={() => handleDelete(f.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}