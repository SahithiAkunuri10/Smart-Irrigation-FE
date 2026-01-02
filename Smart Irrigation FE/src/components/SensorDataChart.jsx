import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import axios from "axios";
import "chart.js/auto";
import "react-circular-progressbar/dist/styles.css";
import "./css/SensorDataChart.css";
import PropTypes from "prop-types";
import CONFIG from "../config";
import { useTheme } from "../components/ThemeContext";
 
const SensorDataChart = ({display}) => {
  const { theme } = useTheme();
  const [sensorData, setSensorData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState("Last Hour");
 
  // Fetch data on component mount
  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        const token = localStorage.getItem("token");
        console.log("token from local storage: ",token);
        const sensorResponse = await axios.get(CONFIG.SENSOR_DATA, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        const waterResponse = await axios.get(CONFIG.WATER_RESERVOIR, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        const waterLevel = waterResponse.data.currentLevel || 0;
        // Add water level to each sensor data item
        const sensorData = sensorResponse.data.map((item) => ({
          ...item,
          waterLevel, // Add water level property
        }));
 
        setSensorData(sensorData.reverse()); // Ensure data is in reverse order
        setFilteredData(sensorData); // Set initial filtered data
      } catch (error) {
        console.error("Error fetching sensor data:", error);
      }
    };
 
    const interval = setInterval(() => {
      fetchSensorData();
    }, 3000);
 
    return () => clearInterval(interval);
  }, []);
 
  // Filter data based on selected time range
  useEffect(() => {
    const filterDataByTimeRange = () => {
      const now = Date.now();
      const hour = 60 * 60 * 1000;
      const day = 24 * hour;
 
      switch (selectedTimeRange) {
        case "Last Hour":
          return sensorData.filter(
            (d) => new Date(d.timestamp).getTime() >= now - hour
          );
        case "Yesterday":{
          const yesterdayStart = new Date();
          yesterdayStart.setDate(yesterdayStart.getDate() - 1);
          yesterdayStart.setHours(0, 0, 0, 0);
          const yesterdayEnd = new Date(yesterdayStart);
          yesterdayEnd.setHours(23, 59, 59, 999);
          return sensorData.filter(
            (d) =>
              new Date(d.timestamp).getTime() >= yesterdayStart.getTime() &&
              new Date(d.timestamp).getTime() <= yesterdayEnd.getTime()
          );
        }
        case "Last Week":
          return sensorData.filter(
            (d) => new Date(d.timestamp).getTime() >= now - 7 * day
          );
        default:
          return sensorData;
      }
    };
 
    setFilteredData(filterDataByTimeRange());
  }, [selectedTimeRange, sensorData]); // Re-run when time range or sensor data changes
 
  // Get the latest data for the progress bars
  const latestData = sensorData && sensorData.length > 0 ? sensorData[0] : null;
  console.log(latestData);
 
  // Chart data configuration
  const chartData = {
    labels: filteredData.map((d, index) => {
      const timeLabel = new Date(d.timestamp).toLocaleTimeString();
      return filteredData.length > 1
        ? timeLabel
        : `${timeLabel} (${index + 1})`;
    }),
 
    datasets: [
      {
        label: "Soil Moisture (%)",
        data: filteredData.map((d) => d.soilMoisture),
        borderColor: "rgba(75, 192, 192, 1)",
        fill: false,
        tension: 0.1,
        backgroundColor: "rgba(75, 192, 192, 1)",
      },
      // {
      //   label: "Water Level (%)",
      //   data: filteredData.map((d) => d.waterLevel),
      //   borderColor: "rgba(153, 102, 255, 1)",
      //   fill: false,
      //   tension: 0.1,
      // },
      {
        label: "Humidity (%)",
        data: filteredData.map((d) => d.humidity),
        borderColor: "rgba(255, 159, 64, 1)",
        fill: false,
        tension: 0.1,
        backgroundColor:"rgba(255, 159, 64, 1)",
      },
      {
        label: "Temperature (°C)",
        data: filteredData.map((d) => d.temperature),
        borderColor: "rgba(255, 99, 132, 1)",
        fill: false,
        tension: 0.1,
        backgroundColor:"rgba(255, 99, 132, 1)",
      },
    ],
  };
 
  // Circular progress style configuration
  const progressStyle = (color) =>
    buildStyles({
      pathColor: color,
      textColor: color,
      trailColor: "#d6d6d6",
      textSize: "16px",
    });
 
  // Chart options configuration
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels:{
          color: theme === "dark" ? "white" : "black",
        }
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Time",
          color: theme === "dark" ? "white" : "black",
        },
        ticks: {
          color: theme === "dark" ? "white" : "black",
        },
      },
      y: {
        title: {
          display: true,
          text: "Value",
          color: theme === "dark" ? "white" : "black",
        },
        ticks: {
          color: theme === "dark" ? "white" : "black",
        },
      },
    },
  };
 
  // Loading state or progress display
  if (!latestData) {
    return (
      <div className="sensor-progress-row">
        {/* Skeleton loaders for sensor cards */}
        <div className="row-one">
          <div className={`skeleton-card ${theme === "dark" ? "dark-mode" : ""}`}></div>
          <div className={`skeleton-card ${theme === "dark" ? "dark-mode" : ""}`}></div>
        </div>
        <div className="row-two">
          <div className={`skeleton-card ${theme === "dark" ? "dark-mode" : ""}`}></div>
          <div className={`skeleton-card ${theme === "dark" ? "dark-mode" : ""}`}></div>
        </div>
   
        {/* Skeleton loader for chart */}
        <div className="chart-row">
          <div className={`skeleton-chart ${theme === "dark" ? "dark-mode" : ""}`}></div>
        </div>
      </div>
    );
  }
 
 
    return (
      <div className={`sensor-progress-row ${theme === "dark" ? "dark-mode" : ""}`}>
        <div className="row-one">
          <div className={`custom-sensor-block ${theme === "dark" ? "dark-mode" : ""}`}>
            <div className="custom-progress-bar">
              <CircularProgressbar
                value={latestData.soilMoisture}
                text={`${latestData.soilMoisture}%`}
                styles={progressStyle(
                  latestData.soilMoisture > 80 ? "#ff4d4d" : "#48C78E"
                )}
              />
            </div>
            <i className="fas fa-seedling sensor-icon"></i>
            <p className="sensor-title">Soil Moisture</p>
          </div>
 
          <div className={`custom-sensor-block ${theme === "dark" ? "dark-mode" : ""}`}>
            <div className="custom-progress-bar">
              <CircularProgressbar
                value={latestData.waterLevel}
                text={`${latestData.waterLevel}%`}
                styles={progressStyle(
                  latestData.waterLevel > 80 ? "#3498db" : "#3498DB"
                )}
              />
            </div>
            <i className="fas fa-water sensor-icon"></i>
            <p className="sensor-title">Water Reservoir</p>
          </div>
        </div>
        <div className="row-two">
          <div className={`custom-sensor-block ${theme === "dark" ? "dark-mode" : ""}`}>
            <div className="custom-progress-bar">
              <CircularProgressbar
                value={latestData.humidity}
                text={`${latestData.humidity}%`}
                styles={progressStyle(
                  latestData.humidity > 75 ? "#ff4d4d" : "#F1C40F"
                )}
              />
            </div>
            <i className="fas fa-cloud sensor-icon"></i>
            <p className="sensor-title">Humidity</p>
          </div>
 
          <div className={`custom-sensor-block ${theme === "dark" ? "dark-mode" : ""}`}>
            <div className="custom-progress-bar">
              <CircularProgressbar
                value={latestData.temperature}
                text={`${latestData.temperature}°C`}
                styles={progressStyle(
                  latestData.temperature > 30 ? "#E74C3C" : "#FF9F43"
                )}
              />
            </div>
            <i className="fas fa-thermometer-half sensor-icon"></i>
            <p className="sensor-title">Temperature</p>
          </div>
        </div>
       
        <div className="chart-row">
        <div className="time-range-buttons" >
          {["Last Hour", "Yesterday", "Last Week"].map((range) => (
        <button
        key={range}
        className={`time-range-btn 
          ${selectedTimeRange === range ? "active" : ""} 
          ${theme === "dark" ? "dark-mode" : ""}`}
        onClick={() => setSelectedTimeRange(range)}
      >
        {range}
      </button>
          ))}
        </div>
          <Line data={chartData} options={chartOptions} />
       
        </div>
      </div>
    );
 
};
 
SensorDataChart.propTypes={
  display: PropTypes.bool.isRequired,
 
};
 
export default SensorDataChart;