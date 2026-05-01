import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import { getWishlist, removeWishlist, getProperties } from "../services/api";
import { useNavigate } from "react-router-dom";

function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [properties, setProperties] = useState([]);

  const navigate = useNavigate();

  // ✅ GET USER FROM LOCALSTORAGE
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    fetchData();
  }, []);

  // ✅ FETCH BOTH DATA TOGETHER (IMPORTANT FIX)
  const fetchData = async () => {
    try {
      const [wishRes, propRes] = await Promise.all([
        getWishlist(userId),
        getProperties()
      ]);

      console.log("Wishlist:", wishRes.data);
      console.log("Properties:", propRes.data);

      setWishlistItems(wishRes.data);
      setProperties(propRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  // ✅ REMOVE FROM WISHLIST
  const handleRemove = async (propertyId) => {
    try {
      await removeWishlist(userId, propertyId);
      fetchData(); // refresh
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ MATCH DATA
  const wishlistProperties = properties.filter((p) =>
    wishlistItems.some((w) => w.propertyId === p.id)
  );

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🏠 HomeSphere</h2>
        <ul>
          <li onClick={() => navigate("/dashboard")}>🏠 Dashboard</li>
          <li className="active">❤️ Wishlist</li>
          <li>📊 Analytics</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">

        <div className="header">
          <h1>❤️ My Wishlist</h1>
        </div>

        {/* EMPTY */}
        {wishlistProperties.length === 0 ? (
          <div style={{ color: "#aaa", marginTop: "50px" }}>
            No properties in wishlist 😔
          </div>
        ) : (
          <div className="grid">
            {wishlistProperties.map((p) => (
              <div
                className="card"
                key={p.id}
                onClick={() => navigate(`/property/${p.id}`)}
              >
                <img src={p.image} alt="" />

                <div className="card-content">
                  <h3>{p.title}</h3>
                  <p>{p.city}</p>
                  <span>₹{p.price}/month</span>
                </div>

                {/* ❌ REMOVE */}
                <div
                  className="wishlist"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(p.id);
                  }}
                >
                  ❌
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Wishlist;