import React, { useState, useEffect, useRef } from "react";
import SensorDataChart from "./SensorDataChart.jsx";
import IrrigationStatus from "./IrrigationStatus.jsx";
import DashboardNavbar from "./DashboardNavbar.jsx";
import {
  Container,
  Row,
  Col,
} from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./css/Dashboard.css";
import WeatherDetails from "./WeatherDetails.jsx";
import NotificationContainer from "./NotificationContainer.jsx";
import axios from "axios";
import CONFIG from "../config.js";
import { useTheme } from "./ThemeContext.jsx";
import { useNavigate } from "react-router-dom";
 
const newAlerts = [];
 
const Dashboard = () => {
 
  const { theme } = useTheme();
  const [irrigationDuration] = useState(15);
  const [alerts, setAlerts] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [previousAlertCondition, setPreviousAlertCondition] = useState([]);
  const unreadCount = alerts.filter((alert) => !alert.isRead).length;
  const [isTriggerIrrigation, setIsTriggerIrrigation] = useState(false);
  const navigate=useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem("token");
    console.log("token ",token)
    if(!token||token ==="undefined")
      navigate("/login");
 
  },[navigate])
 
  const checkForAlerts = async () => {
    try {
      const token = localStorage.getItem("token");
      console.log("token from local storage: ",token);
      const sensorResponse = await axios.get(CONFIG.SENSOR_DATA,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const waterResponse = await axios.get(CONFIG.WATER_RESERVOIR,{
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
 
      const reversedSensorData = [...sensorResponse.data].reverse(); // Creating a copy of the array and reversing
      const latestData = {
        ...reversedSensorData[0],
        waterLevel: waterResponse.data.currentLevel || 0,
      };
      console.log(reversedSensorData);
 
      const newAlertConditions = new Set(previousAlertCondition);
 
      // Check for alert conditions
      if (latestData.waterLevel <=10 && !newAlertConditions.has("waterLow")) {
        const message =
          "Caution: Water level was too low. Automatic refill to 100% initiated.";
        newAlerts.push({ message, timestamp: Date.now(), isRead: false });
        newAlertConditions.add("waterLow");
        toast.warning(message);
      }
 
      if (
        latestData.soilMoisture > 80 &&
        !newAlertConditions.has("soilMoistureHigh")
      ) {
        const message = "Alert: Soil moisture is too high!";
        newAlerts.push({ message, timestamp: Date.now(), isRead: false });
        newAlertConditions.add("soilMoistureHigh");
        toast.error(message);
      }
 
      if (latestData.humidity > 75 && !newAlertConditions.has("humidityHigh")) {
        const message = "Info: Humidity is too high";
        newAlerts.push({ message, timestamp: Date.now(), isRead: false });
        newAlertConditions.add("humidityHigh");
        toast.info(message);
      }
 
      if (
        latestData.temperature > 30 &&
        !newAlertConditions.has("temperatureHigh")
      ) {
        const message = "Warning: Temperature is above the normal level";
        newAlerts.push({ message, timestamp: Date.now(), isRead: false });
        newAlertConditions.add("temperatureHigh");
        toast.warning(message);
      }
 
      // Update alerts state
      if (newAlerts.length > 0) {
        setAlerts((prevAlerts) => {
          const updatedAlerts = [...prevAlerts];
 
          newAlerts.forEach((newAlert) => {
            const existingAlertIndex = updatedAlerts.findIndex(
              (alert) => alert.message === newAlert.message
            );
 
            if (existingAlertIndex !== -1) {
              updatedAlerts[existingAlertIndex].timestamp = newAlert.timestamp;
            } else {
              updatedAlerts.push(newAlert);
            }
          });
 
          return updatedAlerts;
        });
 
        setPreviousAlertCondition(Array.from(newAlertConditions));
        newAlerts.length=0;
      }
    } catch (error) {
      console.error("Error fetching latest data for alerts:", error);
    }
  };
 
const triggerIrrigation = async () => {
  try {
    const token = localStorage.getItem("token");
    const response = await axios.get(CONFIG.IRRIGATION_TRIGGER, {
      headers: {
        Authorization: `Bearer ${token}`,
      }
    });
    const message = response.data.trim();
    if(message.includes("Water level too low")){
      toast.warning(message);
    }
    else{
      handleAlert(message);
    }
    console.log(response);
  } catch (error) {
    console.error("Error triggering irrigation: ", error);
    newAlerts.push({ error, timestamp: Date.now(), isRead: false });
    toast.error("Error: While Triggering the Irrigation");
  }
};
 
const handleAlert = (message) => {
  newAlerts.push({ message, timestamp: Date.now(), isRead: false });
  if (message.includes("No Irrigation needed")) {
    toast.info(message);
  }
    else if( message.includes("Water level too low")){
      toast.warning(message);
    }
   else if (message.includes("Triggering irrigation")) {
    setIsTriggerIrrigation(true);
    toast.success(message);
    handleIrrigationActivation();
  } else {
    toast.info(message);
  }
};
//snooze button
  useEffect(() => {
    const interval = setInterval(() => {
      checkForAlerts();
      triggerIrrigation();
    }, 40000);
 
    return () => clearInterval(interval); // Clear interval on unmount
  }, []);
 
  const toggleNotifications = () => {
    setShowNotifications((prevShow) => !prevShow);
 
    if (!showNotifications) {
      setAlerts((prevAlerts) =>
        prevAlerts.map((alert) => ({ ...alert, isRead: true }))
      );
    }
  };
 
  const deleteNotification = (id) => {
    setAlerts((prevAlerts) => prevAlerts.filter((alert) => alert.timestamp !== id));
   };
 
  const handleIrrigationActivation = () => {
    setIsTriggerIrrigation(true);
    setTimeout(() => setIsTriggerIrrigation(false), irrigationDuration * 1000);
  };
 
 
  return (
    <Container className={`dashboard-container mt-4 ${theme === "dark" ? "dark-mode" : ""}`}>
      <div className="header-container">
        <div className="navbar-col">
      <DashboardNavbar
        toggleNotifications={toggleNotifications}
        unreadCount={unreadCount}
      />
      </div>
      <div className="irrigation-col">
          <IrrigationStatus
                isActive={isTriggerIrrigation}
                duration={irrigationDuration}
              />
              </div>
              </div>
      <NotificationContainer
        alerts={alerts}
        showNotifications={showNotifications}
        onClose={toggleNotifications}
        onDelete={deleteNotification}
      />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        draggable
        pauseOnHover
      />
 
      <Row className="mt-4">
        <Col md={12}>
          <div className="progress-bar-section">
           
            <SensorDataChart display="true" />
          </div>
        </Col>
      </Row>
      <Row>
        <Col md={12} className="text-center mb-4">
        <Row className="mt-4 mb-4 justify-content-center align-items-center">
            <div className="dashboard">
              <WeatherDetails />
            </div>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};
 
export default Dashboard;