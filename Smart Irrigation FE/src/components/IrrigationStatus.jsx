import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import "./css/IrrigationStatus.css";
import PropTypes from "prop-types";
import { useTheme } from "../components/ThemeContext"; // Import useTheme
 
const IrrigationStatus = ({ isActive, duration }) => {
 const [timeRemaining, setTimeRemaining] = useState(duration);
 const { theme } = useTheme(); // Get theme from context
 useEffect(() => {
   if (isActive && timeRemaining > 0) {
     const interval = setInterval(() => {
       setTimeRemaining((prevTime) => prevTime - 1);
     }, 1000);
     return () => clearInterval(interval);
   }
 }, [isActive, timeRemaining]);
 useEffect(() => {
   if (!isActive) {
     setTimeRemaining(duration);
   }
 }, [isActive, duration]);
 return (
<div className={`irrigation-status-container ${theme === "dark" ? "dark-mode" : ""}`}>
<h2>Irrigation Status</h2>
<Button
       className={`irrigation-status-btn ${isActive ? "active" : "inactive"} ${
         theme === "dark" ? "dark-button" : ""
       }`}
       disabled
>
       {isActive ? "Irrigation Active" : "Irrigation Inactive"}
</Button>
     {isActive ? (
<div className="timer">
<p>
           Irrigation will run for: <strong>{timeRemaining} secs</strong>
</p>
</div>
     ) : (
<div className="timer">
<p>Irrigation is currently offline.</p>
</div>
     )}
</div>
 );
};
IrrigationStatus.propTypes = {
 isActive: PropTypes.bool.isRequired,
 duration: PropTypes.number.isRequired,
};
export default IrrigationStatus;