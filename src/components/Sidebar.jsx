import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaTachometerAlt, FaUserLock, FaFont, FaPalette, FaTimes, FaHeartbeat, FaPills } from 'react-icons/fa'
import './Sidebar.css' // Custom CSS

export default function Sidebar() {
  // Close the offcanvas sidebar manually (for mobile)
  const handleClose = () => {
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
  };

  // Improved mobile sidebar coloring
  const mobileSidebarStyle = {
    background: "#1a1a1a",
    color: "#ffd600",
    minHeight: "100vh",
    padding: "0"
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className="sidebar d-none d-lg-block p-3"
        style={{
          background: "#1a1a1a",
          color: "#ffd600",
          minHeight: "100vh"
        }}
      >
        <div className="logo mb-4">
          <div className="brand" style={{ color: "#ffd600", fontWeight: "bold" }}>
            <span className="brand-icon" style={{ fontSize: 28 }}>🍇</span> BERRY
          </div>
        </div>
        <nav className="nav flex-column">
          <NavLink
            to="/"
            className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
            style={({ isActive }) => ({
              color: isActive ? "#1a1a1a" : "#ffd600",
              background: isActive ? "#ffd600" : "transparent",
              fontWeight: isActive ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              gap: 10
            })}
          >
            <FaTachometerAlt style={{ fontSize: 18 }} />
            Dashboard
          </NavLink>
          <div className="mt-4 sidebar-heading" style={{ color: "#ffd600", opacity: 0.8 }}>Medical</div>
          <NavLink
            to="/login"
            className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
            style={({ isActive }) => ({
              color: isActive ? "#1a1a1a" : "#ffd600",
              background: isActive ? "#ffd600" : "transparent",
              fontWeight: isActive ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              gap: 10
            })}
          >
            <FaHeartbeat style={{ fontSize: 18 }} />
            Login
          </NavLink>
          <div className="mt-4 sidebar-heading" style={{ color: "#ffd600", opacity: 0.8 }}>Medication</div>
          <NavLink
            to="/medication"
            className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
            style={({ isActive }) => ({
              color: isActive ? "#1a1a1a" : "#ffd600",
              background: isActive ? "#ffd600" : "transparent",
              fontWeight: isActive ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              gap: 10
            })}
          >
            <FaPills style={{ fontSize: 18 }} />
            Medication
          </NavLink>
          <div className="mt-4 sidebar-heading" style={{ color: "#ffd600", opacity: 0.8 }}>Users</div>
          <NavLink
            to="/users"
            className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
            style={({ isActive }) => ({
              color: isActive ? "#1a1a1a" : "#ffd600",
              background: isActive ? "#ffd600" : "transparent",
              fontWeight: isActive ? "bold" : "normal",
              display: "flex",
              alignItems: "center",
              gap: 10
            })}
          >
            <FaUserLock style={{ fontSize: 18 }} />
            Users
          </NavLink>
        </nav>
      </aside>

      {/* Mobile Sidebar (Offcanvas) */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="sidebarOffcanvas"
        style={mobileSidebarStyle}
      >
        <div className="offcanvas-header border-bottom" style={{ background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div className="offcanvas-title brand" style={{ color: "#ffd600", fontWeight: "bold", display: "flex", alignItems: "center", gap: 8 }}>
            <span className="brand-icon" style={{ fontSize: 28 }}>🍇</span> BERRY
          </div>
          <button
            type="button"
            className="btn"
            aria-label="Close"
            style={{
              background: "transparent",
              color: "#ffd600",
              borderRadius: "50%",
              border: "none",
              width: 36,
              height: 36,
              minWidth: 36,
              minHeight: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              fontSize: 24,
              boxShadow: "none",
              padding: 0,
              transition: "background 0.2s, color 0.2s"
            }}
            onClick={handleClose}
          >
            <FaTimes />
          </button>
        </div>
        <div className="offcanvas-body" style={{ paddingTop: 0 }}>
          <nav className="nav flex-column">
            <NavLink
              to="/"
              className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
              style={({ isActive }) => ({
                color: isActive ? "#1a1a1a" : "#ffd600",
                background: isActive ? "#ffd600" : "transparent",
                fontWeight: isActive ? "bold" : "normal",
                display: "flex",
                alignItems: "center",
                gap: 10
              })}
              onClick={handleClose}
            >
              <FaTachometerAlt style={{ fontSize: 18 }} />
              Dashboard
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
              style={({ isActive }) => ({
                color: isActive ? "#1a1a1a" : "#ffd600",
                background: isActive ? "#ffd600" : "transparent",
                fontWeight: isActive ? "bold" : "normal",
                display: "flex",
                alignItems: "center",
                gap: 10
              })}
              onClick={handleClose}
            >
              <FaHeartbeat style={{ fontSize: 18 }} />
              Login
            </NavLink>
            <NavLink
              to="/medication"
              className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
              style={({ isActive }) => ({
                color: isActive ? "#1a1a1a" : "#ffd600",
                background: isActive ? "#ffd600" : "transparent",
                fontWeight: isActive ? "bold" : "normal",
                display: "flex",
                alignItems: "center",
                gap: 10
              })}
              onClick={handleClose}
            >
              <FaPills style={{ fontSize: 18 }} />
              Medication
            </NavLink>
            <NavLink
              to="/colors"
              className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
              style={({ isActive }) => ({
                color: isActive ? "#1a1a1a" : "#ffd600",
                background: isActive ? "#ffd600" : "transparent",
                fontWeight: isActive ? "bold" : "normal",
                display: "flex",
                alignItems: "center",
                gap: 10
              })}
              onClick={handleClose}
            >
              <FaPalette style={{ fontSize: 18 }} />
              Colors
            </NavLink>
            <NavLink
              to="/users"
              className={({ isActive }) => "nav-link" + (isActive ? ' active' : '')}
              style={({ isActive }) => ({
                color: isActive ? "#1a1a1a" : "#ffd600",
                background: isActive ? "#ffd600" : "transparent",
                fontWeight: isActive ? "bold" : "normal",
                display: "flex",
                alignItems: "center",
                gap: 10
              })}
              onClick={handleClose}
            >
              <FaUserLock style={{ fontSize: 18 }} />
              Users
            </NavLink>
          </nav>
        </div>
      </div>
    </>
  )
}
