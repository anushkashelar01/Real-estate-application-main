import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUserProfile } from "../services/api";
import "./Dashboard.css";

function Profile() {
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();

  // ✅ GET LOGGED USER
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getUserProfile(userId);
      setUserData(res.data);
    } catch (err) {
      console.log(err);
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
          <li className="active">👤 Profile</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>👤 My Profile</h1>

        <div style={cardStyle}>

          <h2>{userData.name}</h2>

          <p><strong>Email:</strong> {userData.email}</p>

          <p><strong>Role:</strong> {userData.role}</p>

          {/* OPTIONAL LOGOUT */}
          <button style={btnStyle} onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}>
            Logout
          </button>

        </div>
      </div>
    </div>
  );
}

// 🔥 STYLES
const cardStyle = {
  marginTop: "30px",
  padding: "30px",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "20px",
  backdropFilter: "blur(15px)",
  width: "400px",
  textAlign: "center"
};

const btnStyle = {
  marginTop: "20px",
  padding: "10px 20px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(90deg, #ff4d6d, #ff9f43)",
  color: "white",
  cursor: "pointer"
};

export default Profile;