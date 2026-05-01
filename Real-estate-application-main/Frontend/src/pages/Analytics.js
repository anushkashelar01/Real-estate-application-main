import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { getProperties, getWishlist } from "../services/api";
import { useNavigate } from "react-router-dom";

function Analytics() {
  const [properties, setProperties] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const navigate = useNavigate();

  // ✅ FIXED USER ID
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const propRes = await getProperties();
      const wishRes = await getWishlist(userId);

      setProperties(propRes.data);
      setWishlist(wishRes.data);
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
          <li className="active">📊 Analytics</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>📊 Analytics</h1>

        <div className="grid">

          {/* TOTAL PROPERTIES */}
          <div className="card" style={cardStyle}>
            <h2>Total Properties</h2>
            <p style={valueStyle}>{properties.length}</p>
          </div>

          {/* WISHLIST COUNT */}
          <div className="card" style={cardStyle}>
            <h2>Wishlist Count</h2>
            <p style={valueStyle}>{wishlist.length}</p>
          </div>

        </div>

      </div>
    </div>
  );
}

// 🔥 PREMIUM CARD STYLE
const cardStyle = {
  padding: "20px",
  textAlign: "center",
  background: "rgba(255,255,255,0.05)",
  borderRadius: "15px",
  backdropFilter: "blur(10px)"
};

const valueStyle = {
  fontSize: "30px",
  color: "#00ff9d",
  marginTop: "10px"
};

export default Analytics;