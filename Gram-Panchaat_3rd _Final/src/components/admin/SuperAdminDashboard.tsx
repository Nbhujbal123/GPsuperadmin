// @ts-nocheck
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/Admin.css";

const SuperAdminDashboard = () => {
  const [username, setUsername] = useState("superadmin");
  const [switching, setSwitching] = useState("");
  const [error, setError] = useState("");
  const [selectedSite, setSelectedSite] = useState("gram-p");
  const navigate = useNavigate();

  useEffect(() => {
    const verifySuperAdmin = async () => {
      const token = localStorage.getItem("superAdminToken");
      if (!token) {
        navigate("/super-admin/login");
        return;
      }

      try {
        const res = await fetch("http://localhost:54112/api/auth/verify", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (!res.ok || !data?.isSuperAdmin) {
          localStorage.removeItem("superAdminToken");
          localStorage.removeItem("superAdminUsername");
          navigate("/super-admin/login");
          return;
        }

        setUsername(data.username || localStorage.getItem("superAdminUsername") || "superadmin");
      } catch (err) {
        console.error("Super admin verification error:", err);
        localStorage.removeItem("superAdminToken");
        localStorage.removeItem("superAdminUsername");
        navigate("/super-admin/login");
      }
    };

    verifySuperAdmin();
  }, [navigate]);

  const handleSiteOpen = async (siteCode) => {
    setSwitching(siteCode);
    setError("");

    try {
      const superToken = localStorage.getItem("superAdminToken");
      if (!superToken) {
        navigate("/super-admin/login");
        return;
      }

      const res = await fetch("http://localhost:54112/api/auth/super/switch-site", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${superToken}`,
        },
        body: JSON.stringify({ siteCode }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || "Unable to open selected panel");
        setSwitching("");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("siteCode", data.siteCode);
      localStorage.setItem("username", data.username || `superadmin-${siteCode}`);

      navigate("/admin/dashboard");
    } catch (err) {
      console.error("Site switch error:", err);
      setError("Server error while opening panel.");
    } finally {
      setSwitching("");
    }
  };

  const handleSuperLogout = () => {
    localStorage.removeItem("superAdminToken");
    localStorage.removeItem("superAdminUsername");
    localStorage.removeItem("token");
    localStorage.removeItem("siteCode");
    localStorage.removeItem("username");
    navigate("/super-admin/login");
  };

  const sitePanels = [
    {
      key: "gram-p",
      title: "Admin Site",
      description: "Open Gram Admin Panel directly",
      actionText: "Open Admin Panel",
      icon: "fas fa-landmark",
      theme: "green",
    },
    {
      key: "panchayat",
      title: "Panchayat Site",
      description: "Open Panchayat Admin Panel directly",
      actionText: "Open Panchayat Panel",
      icon: "fas fa-city",
      theme: "teal",
    },
  ];

  const dashboardStats = [
    { label: "Total Panels", value: sitePanels.length, icon: "fas fa-th-large" },
    { label: "Super Access", value: "Active", icon: "fas fa-user-shield" },
    { label: "Direct Login", value: "Enabled", icon: "fas fa-bolt" },
  ];

  const selectedPanel = sitePanels.find((panel) => panel.key === selectedSite) || sitePanels[0];

  return (
    <div className="super-admin-dashboard-page">
      <div className="container-fluid">
        <div className="super-admin-dashboard-shell">
          <div className="super-admin-hero mb-4">
            <div>
              <p className="super-admin-eyebrow mb-2">Control Center</p>
              <h2 className="mb-2">Super Admin Dashboard</h2>
              <p className="mb-0">Welcome back, {username}. Manage and open site panels in one click.</p>
            </div>
            <button className="btn btn-danger super-admin-logout-btn" onClick={handleSuperLogout}>
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </button>
          </div>

          <div className="row g-3 mb-4">
            {dashboardStats.map((item) => (
              <div className="col-md-4" key={item.label}>
                <div className="super-admin-stat-card">
                  <div>
                    <p className="mb-1">{item.label}</p>
                    <h4 className="mb-0">{item.value}</h4>
                  </div>
                  <i className={item.icon}></i>
                </div>
              </div>
            ))}
          </div>

          <div className="super-admin-section-header mb-3">
            <h5 className="mb-1">Site Selection</h5>
            <p className="mb-0">All available sites are listed in the dropdown. Select one and open instantly.</p>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <div className="super-admin-panel-card green p-4">
            <div className="mb-3 text-start">
              <label htmlFor="site-select" className="form-label fw-semibold">
                Select Site
              </label>
              <select
                id="site-select"
                className="form-select"
                value={selectedSite}
                onChange={(e) => setSelectedSite(e.target.value)}
                disabled={switching !== ""}
              >
                {sitePanels.map((panel) => (
                  <option key={panel.key} value={panel.key}>
                    {panel.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="text-start">
                <h4 className="mb-1">{selectedPanel.title}</h4>
                <p className="mb-0">{selectedPanel.description}</p>
              </div>
              <button
                className="btn btn-light"
                onClick={() => handleSiteOpen(selectedSite)}
                disabled={switching !== ""}
              >
                <i className={`${selectedPanel.icon} me-2`}></i>
                {switching === selectedSite ? "Opening..." : selectedPanel.actionText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminDashboard;
