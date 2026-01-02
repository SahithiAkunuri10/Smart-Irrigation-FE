import React from "react";
import PropTypes from "prop-types";
import { formatDistanceToNow } from "date-fns";
import "./css/NotificationContainer.css";
import { FaTimes } from "react-icons/fa";
import { useTheme } from "../components/ThemeContext"; // Import Theme Context
 
const NotificationContainer = ({ alerts, showNotifications, onClose, onDelete }) => {
 const { theme } = useTheme(); // Get theme from context
 if (!showNotifications) return null;
 return (
<div className={`notification-container ${theme === "dark" ? "dark-mode" : ""}`}>
<div className={`notification-header ${theme === "dark" ? "dark-mode" : ""}`}>
<span className="notification-title">Notifications</span>
<button className="close-button" onClick={onClose}>
<FaTimes />
</button>
</div>
<div className="notification-content">
       {alerts.length > 0 ? (
         alerts.map((alert) => (
<div key={alert.id || alert.timestamp} className="notification-item">
<p className="notification-message">
               {alert.message || "No message available"}
</p>
<p className="notification-timestamp">
               {alert.timestamp
                 ? formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })
                 : "No timestamp available"}
</p>
<button className="delete-button" onClick={() => onDelete(alert.timestamp)}>
<FaTimes />
</button>
<hr className="divider" />
</div>
         ))
       ) : (
<p className="no-alerts-message">No new alerts</p>
       )}
</div>
</div>
 );
};
NotificationContainer.propTypes = {
 alerts: PropTypes.arrayOf(
   PropTypes.shape({
     id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
     message: PropTypes.string,
     timestamp: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
   })
 ).isRequired,
 showNotifications: PropTypes.bool.isRequired,
 onClose: PropTypes.func.isRequired,
 onDelete: PropTypes.func.isRequired,
};
export default NotificationContainer;