import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

function Admin() {
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const user = storedUser ? JSON.parse(storedUser) : null;

    console.log("Logged User:", user);

    if (!user || user.role !== "ADMIN") {
      alert("Access Denied! Admin only 🚫");
      navigate("/");
      return;
    }

    fetchData();
  }, []);

  // ================= FETCH DATA =================
  const fetchData = async () => {
    try {
      const usersRes = await API.get("/admin/users");
      const propRes = await API.get("/admin/properties");

      setUsers(usersRes.data);
      setProperties(propRes.data);
    } catch (err) {
      console.log("Admin Fetch Error:", err);
    }
  };

  // ================= DELETE USER =================
  const deleteUser = async (id) => {
    try {
      await API.delete(`/admin/users/${id}`);
      alert("User deleted ✅");
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= MAKE ADMIN =================
  const makeAdmin = async (id) => {
    try {
      await API.put(`/admin/make-admin/${id}`);
      alert("User promoted to Admin ✅");
      fetchData();
    } catch (err) {
      alert("Failed to update role ❌");
    }
  };

  // ================= DELETE PROPERTY =================
  const deleteProperty = async (id) => {
    try {
      await API.delete(`/admin/properties/${id}`);
      alert("Property deleted ✅");
      fetchData();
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
          <li onClick={() => navigate("/reports")}>🚫 Reports</li>
          <li onClick={() => navigate("/admin-reviews")}>⭐ Reviews</li>
          <li className="active">🛠 Admin</li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="main">
        <h1>🛠 Admin Panel</h1>

        {/* USERS */}
        <h2>👤 Users</h2>
        <div className="grid">
          {users.length === 0 ? (
            <p>No users found</p>
          ) : (
            users.map((u) => (
              <div className="card" key={u.id}>
                <h3>{u.name}</h3>
                <p>{u.email}</p>

                {/* ROLE BADGE */}
                <span className={`role ${u.role}`}>
                  {u.role || "BUYER"}
                </span>

                {/* ACTION BUTTONS */}
                <div style={{ marginTop: "10px" }}>
                  
                  {/* MAKE ADMIN BUTTON */}
                  {u.role !== "ADMIN" && (
                    <button
                      onClick={() => makeAdmin(u.id)}
                      style={adminBtn}
                    >
                      Make Admin
                    </button>
                  )}

                  {/* DELETE BUTTON */}
                  <button
                    onClick={() => deleteUser(u.id)}
                    style={deleteBtn}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* PROPERTIES */}
        <h2 style={{ marginTop: "30px" }}>🏠 Properties</h2>
        <div className="grid">
          {properties.length === 0 ? (
            <p>No properties found</p>
          ) : (
            properties.map((p) => (
              <div className="card" key={p.id}>
                <img src={p.image} alt="" />

                <div className="card-content">
                  <h3>{p.title}</h3>
                  <p>{p.city}</p>
                  <span>₹{p.price}</span>
                </div>

                <button
                  onClick={() => deleteProperty(p.id)}
                  style={deleteBtn}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

// 🔥 BUTTON STYLES
const deleteBtn = {
  marginTop: "10px",
  padding: "8px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(90deg, #ff4d6d, #ff9f43)",
  color: "white",
  cursor: "pointer"
};

const adminBtn = {
  marginRight: "10px",
  padding: "8px",
  border: "none",
  borderRadius: "8px",
  background: "linear-gradient(90deg, #00c896, #00ffcc)",
  color: "black",
  cursor: "pointer"
};

export default Admin;