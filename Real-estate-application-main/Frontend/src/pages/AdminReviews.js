import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user || user.role !== "ADMIN") {
      alert("Access Denied 🚫");
      navigate("/");
      return;
    }

    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const res = await API.get("/reviews/all");
    setReviews(res.data);
  };

  const deleteReview = async (id) => {
    await API.delete(`/reviews/${id}`);
    alert("Deleted ✅");
    fetchReviews();
  };

  return (
    <div className="dashboard">

      <div className="sidebar">
        <h2>🏠 HomeSphere</h2>
        <ul>
          <li onClick={() => navigate("/dashboard")}>🏠 Dashboard</li>
          <li onClick={() => navigate("/admin")}>🛠 Admin</li>
          <li className="active">⭐ Reviews</li>
        </ul>
      </div>

      <div className="main">
        <h1>⭐ Review Moderation</h1>

        <div className="grid">
          {reviews.map((r) => (
            <div className="card" key={r.id}>
              <p><b>User:</b> {r.userId}</p>
              <p><b>Property:</b> {r.propertyId}</p>
              <p>{"⭐".repeat(r.rating)}</p>
              <p>{r.comment}</p>

              <button onClick={() => deleteReview(r.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default AdminReviews;