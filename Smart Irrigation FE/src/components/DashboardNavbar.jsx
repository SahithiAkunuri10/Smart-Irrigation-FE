import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import {
  FaBell,
  FaMapMarkedAlt,
  FaSignOutAlt,
  FaUser,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import "./css/Navbar.css";
import PropTypes from "prop-types";
import { jwtDecode } from "jwt-decode";
import { useTheme } from "../components/ThemeContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const DashboardNavbar = ({
  toggleNotifications,
  unreadCount,
}) => {
  const { theme, toggleTheme } = useTheme();
  const [username, setUsername] = useState("User");
  const [location, setLocation] = useState("Unknown Location");
  const navigate=useNavigate();
  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const decodeToken = jwtDecode(token);
        setUsername(decodeToken.username || "User");
        setLocation(decodeToken.location || "Unknown Location");
      }
    } catch (error) {
      console.error("Error decoding token: ", error);
    }
  }, []);

  const handleLogout =()=>{

    localStorage.removeItem("token");
    setTimeout(()=>{
    toast.info("logged out Successfully")
    navigate("/")
    },2000)
    

  }
  return (
    <Navbar
      expand="lg"
      className={`dashboard-navbar ${
        theme === "dark" ? "dark-navbar" : "light-navbar"
      }`}
    >
      <Container fluid>
        <Navbar.Brand href="/" className="navbar-brand">
          🌱 Smart Irrigation Dashboard
        </Navbar.Brand>
        <div className="user-info">
          <span className="user-icon">
            <FaUser size={20} />
          </span>
          <span className="greeting-text">Hello, {username}!</span>
          <span className="location-icon">
            <FaMapMarkedAlt size={20} />
          </span>
          <span className="location-text">{location}</span>
        </div>
        <div className="navbar-actions">
          {/* Notification Bell */}
          <Nav.Item onClick={toggleNotifications} className="notification-icon">
            <FaBell size={23} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </Nav.Item>
          {/* Dark Mode Toggle - Icon Button */}
          <Nav.Item onClick={toggleTheme} className="theme-toggle-icon">
            {theme === "dark" ? <FaSun size={23} /> : <FaMoon size={23} />}
          </Nav.Item>
          {/* Logout */}
          <div className="logout-container" onClick={handleLogout}>
            <FaSignOutAlt size={23} className="logout-icon" />
            <span className="logout-label">Logout</span>
          </div>
        </div>
      </Container>
    </Navbar>
  );
};
DashboardNavbar.propTypes = {
  toggleNotifications: PropTypes.func.isRequired,
  unreadCount: PropTypes.number.isRequired,
  handleLogout: PropTypes.func.isRequired,
};
export default DashboardNavbar;
