import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function PostJob() {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    try {
      await axios.post(
        "http://localhost:5000/api/jobs",
        { title, company, location, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Job posted successfully!");
      navigate("/jobs");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to post job");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "60px auto", padding: "20px" }}>
      <h2>Post a Job</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>Job Title</label><br />
          <input type="text" value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Frontend Developer" required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Company</label><br />
          <input type="text" value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Google" required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Location</label><br />
          <input type="text" value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Hyderabad" required
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label>Description</label><br />
          <textarea value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Job description..." required
            rows="4"
            style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          />
        </div>
        <button type="submit"
          style={{ width: "100%", padding: "10px", backgroundColor: "#3b82f6",
            color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          Post Job
        </button>
      </form>
    </div>
  );
}

export default PostJob;