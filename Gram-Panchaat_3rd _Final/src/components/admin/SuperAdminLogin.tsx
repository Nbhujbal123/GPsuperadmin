// @ts-nocheck
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Admin.css";

const SuperAdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Use the regular login endpoint which now handles super-admin too
      const res = await fetch("http://localhost:54112/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Super admin login failed");
        setLoading(false);
        return;
      }

      // Check if this is a super admin login
      if (data.isSuperAdmin) {
        localStorage.setItem("superAdminToken", data.token);
        localStorage.setItem("superAdminUsername", data.username || username);
        navigate("/super-admin/dashboard");
      } else {
        setError("Invalid super admin credentials");
      }
    } catch (err) {
      console.error("Super admin login error:", err);
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper super-admin-theme">
      <div className="login-card">
        <div className="login-header super-admin-header">
          <h2 className="login-title">Super Admin Login</h2>
          <p className="login-subtitle">Central Access Dashboard</p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="super-username" className="form-label">
              Username
            </label>
            <input
              id="super-username"
              type="text"
              className="form-control"
              placeholder="Enter super admin username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="super-password" className="form-label">
              Password
            </label>
            <input
              id="super-password"
              type="password"
              className="form-control"
              placeholder="Enter super admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block login-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Super Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SuperAdminLogin;
