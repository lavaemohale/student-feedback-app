import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <div className="home-content">
        <h1>Welcome to the Student Feedback App</h1>
        <p>Share your thoughts about your courses and view other students’ feedback.</p>
        <div className="button-group">
          <Link to="/feedback" className="btn-primary">Give Feedback</Link>
          <Link to="/dashboard" className="btn-secondary">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
