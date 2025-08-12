import React, { useState, useEffect } from 'react'

export default function Topbar({ onMenuClick }) {
  const [showNotif, setShowNotif] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Close sidebar when clicking backdrop or pressing ESC
  useEffect(() => {
    if (!sidebarOpen) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        closeSidebar();
      }
    };
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [sidebarOpen]);

  // Helper to close sidebar and remove backdrop
  const closeSidebar = () => {
    const sidebar = document.getElementById('sidebarOffcanvas');
    if (sidebar) {
      sidebar.classList.remove('show');
      sidebar.style.visibility = '';
      sidebar.style.transform = '';
    }
    const backdrop = document.querySelector('.offcanvas-backdrop');
    if (backdrop) {
      backdrop.remove();
    }
    setSidebarOpen(false);
  };

  // Fallback for mobile menu button if Bootstrap JS is not loaded
  const handleMenuClick = (e) => {
    if (typeof onMenuClick === "function") {
      onMenuClick(e);
      return;
    }
    // Try to open the sidebar offcanvas manually
    const sidebar = document.getElementById('sidebarOffcanvas');
    if (sidebar) {
      sidebar.classList.add('show');
      sidebar.style.visibility = 'visible';
      sidebar.style.transform = 'none';
      setSidebarOpen(true);
      // Add backdrop if not present
      if (!document.querySelector('.offcanvas-backdrop')) {
        const backdrop = document.createElement('div');
        backdrop.className = 'offcanvas-backdrop fade show';
        backdrop.onclick = closeSidebar;
        document.body.appendChild(backdrop);
      }
    }
  };

  // Fix coloring for menu button and topbar
  return (
    <nav className="navbar navbar-expand-lg topbar" style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #ffd600 100%)", borderBottom: "1px solid #ffd600" }}>
      <div className="container-fluid">
        <button
          className="btn d-lg-none"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebarOffcanvas"
          style={{
            color: '#ffd600',
            background: '#1a1a1a',
            border: '1px solid #ffd600',
            fontWeight: 'bold',
            fontSize: 22,
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
          }}
          onClick={handleMenuClick}
          aria-label="Open menu"
        >☰</button>
        <div className="ms-3 search-wrap">
          <input
            className="form-control"
            placeholder="Search"
            style={{
              background: "rgba(255,255,255,0.8)",
              color: "#1a1a1a",
              borderColor: "#ffd600"
            }}
          />
        </div>
        <div className="ms-auto d-flex align-items-center gap-3" style={{ position: "relative" }}>
          <button
            className="btn btn-outline-secondary position-relative"
            style={{
              borderColor: "#ffd600",
              color: "#ffd600",
              background: "rgba(26,26,26,0.7)"
            }}
            onClick={() => setShowNotif((prev) => !prev)}
            aria-label="Notifications"
          >
            🔔
            {/* Example notification badge */}
            <span
              style={{
                position: "absolute",
                top: 4,
                right: 6,
                width: 10,
                height: 10,
                background: "red",
                borderRadius: "50%",
                display: "inline-block",
                border: "2px solid #fff"
              }}
            ></span>
          </button>
          {/* Notification dropdown */}
          {showNotif && (
            <div
              style={{
                position: "absolute",
                top: "120%",
                right: 60,
                minWidth: 220,
                background: "#fff",
                color: "#111",
                border: "1px solid #ffd600",
                borderRadius: 8,
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                zIndex: 1000,
                padding: "12px 16px"
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 8 }}>Notifications</div>
              <div style={{ fontSize: 14, color: "#555" }}>No new notifications.</div>
            </div>
          )}
          <div
            className="profile-badge"
            style={{
              background: "#ffd600",
              color: "#1a1a1a",
              borderRadius: "50%",
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: 18,
              border: "2px solid #1a1a1a",
              boxShadow: "0 1px 4px rgba(0,0,0,0.08)"
            }}
          >AB</div>
        </div>
      </div>
    </nav>
  )
}
