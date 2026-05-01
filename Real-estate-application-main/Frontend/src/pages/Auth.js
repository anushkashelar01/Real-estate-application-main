import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../services/api";
import "./Auth.css";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        // 🔐 LOGIN
        const res = await loginUser({
          email: form.email,
          password: form.password
        });

        // ✅ SAVE FULL USER (IMPORTANT)
        localStorage.setItem("user", JSON.stringify(res.data));

        alert("Login Successful ✅");

        navigate("/dashboard");

      } else {
        // 📝 REGISTER
        await registerUser(form);

        alert("Registered Successfully ✅");

        setIsLogin(true);
      }

    } catch (err) {
      console.log(err);
      alert(err.response?.data || "Something went wrong ❌");
    }
  };

  return (
    <div className="auth-wrapper">

      {/* LEFT IMAGE */}
      <div className="auth-left">
        <div className="overlay">
          <h1>Find Your Dream Home 🏡</h1>
          <p>Explore premium properties with best deals</p>
        </div>
      </div>

      {/* RIGHT FORM */}
      <div className="auth-right">
        <div className="auth-box">

          <h2>{isLogin ? "Login" : "Register"}</h2>

          <form onSubmit={handleSubmit}>

            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {isLogin ? "Login" : "Register"}
            </button>

          </form>

          <p
            className="toggle-text"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin
              ? "Don't have an account? Register"
              : "Already have an account? Login"}
          </p>

        </div>
      </div>

    </div>
  );
}

export default Auth;