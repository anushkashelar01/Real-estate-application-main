import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Reports() {
  const [reports, setReports] = useState([]);
  const navigate = useNavigate();

  // ✅ GET LOGGED USER
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // 🔒 ADMIN CHECK
    if (!user || user.role !== "ADMIN") {
      alert("Access Denied! Admin only 🚫");
      navigate("/");
      return;
    }

    fetchReports();
  }, []);

  // ================= FETCH REPORTS =================
  const fetchReports = async () => {
    try {
      const res = await API.get("/reports");
      setReports(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= RESOLVE REPORT =================
  const resolveReport = async (id) => {
    try {
      await API.put(`/reports/${id}/resolve`);
      alert("Report resolved ✅");
      fetchReports();
    } catch (err) {
      console.log(err);
      alert("Failed ❌");
    }
  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🏠 HomeSphere</h2>
        <ul>
          <li onClick={() => navigate("/dashboard")}>🏠 Dashboard</li>
          <li onClick={() => navigate("/wishlist")}>❤️ Wishlist</li>
          <li onClick={() => navigate("/analytics")}>📊 Analytics</li>
          <li onClick={() => navigate("/admin")}>🛠 Admin</li>
          <li className="active">🚫 Reports</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>🚫 Reported Listings</h1>

        <div className="grid">

          {reports.length === 0 ? (
            <p>No reports found</p>
          ) : (
            reports.map((r) => (
              <div className="card" key={r.id}>

                <h3>Report #{r.id}</h3>

                <p><b>User ID:</b> {r.userId}</p>
                <p><b>Property ID:</b> {r.propertyId}</p>
                <p><b>Reason:</b> {r.reason}</p>

                {/* STATUS BADGE */}
                <span className={`role ${r.status}`}>
                  {r.status}
                </span>

                {/* ACTION */}
                {r.status !== "RESOLVED" && (
                  <button
                    onClick={() => resolveReport(r.id)}
                    style={resolveBtn}
                  >
                    Resolve
                  </button>
                )}

              </div>
            ))
          )}

        </div>
      </div>

    </div>
  );
}

// 🔥 BUTTON STYLE
const resolveBtn = {
  marginTop: "10px",
  padding: "8px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(90deg, #00ffcc, #00ccff)",
  color: "#000",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Reports;