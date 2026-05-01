import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import {
  getProperties,
  addWishlist,
  removeWishlist,
  getWishlist,
  getNotifications,
  markAsRead
} from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [properties, setProperties] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");

  const navigate = useNavigate();

  // ✅ USER
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!user) {
      navigate("/");
      return;
    }

    console.log("UserId:", userId); // 🔥 DEBUG

    fetchProperties();
    fetchWishlist();
    fetchNotifications();
  }, []);

  // ================= FETCH PROPERTIES =================
  const fetchProperties = async () => {
    try {
      const res = await getProperties();
      setProperties(res.data);
    } catch (err) {
      console.log("Properties error:", err);
    }
  };

  // ================= FETCH WISHLIST =================
  const fetchWishlist = async () => {
    try {
      if (!userId) return;

      const res = await getWishlist(userId);

      console.log("Wishlist data:", res.data); // 🔥 DEBUG

      const ids = res.data.map((w) => w.propertyId);
      setWishlist(ids);
    } catch (err) {
      console.log("Wishlist fetch error:", err);
    }
  };

  // ================= FETCH NOTIFICATIONS =================
  const fetchNotifications = async () => {
    try {
      const res = await getNotifications(userId);
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= MARK READ =================
  const handleRead = async (id) => {
    await markAsRead(id);
    fetchNotifications();
  };

  // ================= TOGGLE WISHLIST =================
  const toggleWishlist = async (propertyId) => {
    try {
      if (!userId) {
        alert("Login first ❗");
        return;
      }

      console.log("Clicked property:", propertyId);

      if (wishlist.includes(propertyId)) {
        console.log("Removing from wishlist...");
        await removeWishlist(userId, propertyId);
      } else {
        console.log("Adding to wishlist...");
        await addWishlist(userId, propertyId);
      }

      fetchWishlist();

    } catch (err) {
      console.log("Wishlist toggle error:", err);
      alert("Something went wrong ❌");
    }
  };

  // ================= FILTER =================
  const filtered = properties.filter((p) => {
    const matchSearch = p.title
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchCity = cityFilter ? p.city === cityFilter : true;

    const matchPrice =
      priceFilter === "low"
        ? p.price < 20000
        : priceFilter === "mid"
        ? p.price >= 20000 && p.price <= 50000
        : priceFilter === "high"
        ? p.price > 50000
        : true;

    return matchSearch && matchCity && matchPrice;
  });

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>🏠 HomeSphere</h2>
        <ul>
          <li onClick={() => navigate("/dashboard")}>🏠 Dashboard</li>
          <li onClick={() => navigate("/wishlist")}>❤️ Wishlist</li>
          <li onClick={() => navigate("/analytics")}>📊 Analytics</li>
          <li onClick={() => navigate("/profile")}>👤 Profile</li>
          <li onClick={() => navigate("/admin")}>🛠 Admin</li>
          <li>⚙ Settings</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">

        {/* HEADER */}
        <div className="header">
          <h1>Explore Properties</h1>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search property..."
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* FILTERS */}
          <div className="filters">
            <select onChange={(e) => setCityFilter(e.target.value)}>
              <option value="">All Cities</option>
              <option>Pune</option>
              <option>Mumbai</option>
              <option>Goa</option>
              <option>Delhi</option>
              <option>Bangalore</option>
            </select>

            <select onChange={(e) => setPriceFilter(e.target.value)}>
              <option value="">All Prices</option>
              <option value="low">Below ₹20000</option>
              <option value="mid">₹20000 - ₹50000</option>
              <option value="high">Above ₹50000</option>
            </select>
          </div>
        </div>

        {/* 🔔 NOTIFICATIONS */}
        <div style={{ marginTop: "10px" }}>
          <h3>🔔 Notifications</h3>

          {notifications.length === 0 ? (
            <p>No notifications</p>
          ) : (
            notifications.map((n) => (
              <div key={n.id} style={{ marginBottom: "8px" }}>
                <b>{n.title}</b>
                <p>{n.message}</p>

                {!n.read && (
                  <button onClick={() => handleRead(n.id)}>
                    Mark as Read
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* GRID */}
        <div className="grid">
          {filtered.map((p) => (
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

              {/* ❤️ WISHLIST */}
              <div
                className="wishlist"
                onClick={(e) => {
                  e.stopPropagation(); // ✅ IMPORTANT
                  toggleWishlist(p.id);
                }}
              >
                {wishlist.includes(p.id) ? "💖" : "🤍"}
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;