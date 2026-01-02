import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import axios from "axios";
import "./css/WeatherDetails.css";
import CONFIG from "../config.js";
import { useTheme } from "./ThemeContext.jsx";
 
const WeatherDetails = () => {
  const {theme} = useTheme();
  const [weatherData, setWeatherData] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [error, setError] = useState("");
 
  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(CONFIG.WEATHER_DATA, {
          headers: {
            Authorization: `Bearer ${token}`, 
          },
        });
        setWeatherData(response.data);
        if (response.data.weekly && response.data.weekly.length > 0) {
          setSelectedDay(response.data.weekly[0]); // Set the first day as default
        }
      } catch (err) {
        console.error("Error fetching weather data:", err);
        setError("Failed to load weather data. Please try again."); 
      }
    };
    fetchWeatherData();
  }, []);
  if (error) {
    return <div className="error-message">{error}</div>;
  }
 
 
  if (!weatherData || !selectedDay) {
    return (
      <div>
        <div className="skeleton-container">        
        </div>
      </div>
    )
  }
 
  const handleDayClick = (day) => {
    setSelectedDay(day);
  };
 
  // Get the next hour in 24-hour format
  const getNextHour = () => {
    const now = new Date();
    return (now.getHours() + 1) % 24;
  };
 
  const nextHour = getNextHour();
 
  // Generate labels starting from the next hour, only for 8 intervals
  const chartLabels = Array.from({ length: 8 }, (_, i) => {
    const hour24 = (nextHour + i * 3) % 24;
    const hour12 = hour24 % 12 || 12;
    const period = hour24 < 12 ? "AM" : "PM";
    return `${hour12} ${period}`;
  });
 
  // Prepare chart data for hourly temperatures
  const chartData = {
    labels: chartLabels,
    datasets: [
      {
        label: "Temperature (°C)",
        data: selectedDay.hourlyTemps
          .filter((_, index) => index % 3 === 0) // Filter to get every 3rd hour's data
          .map((hour) => hour.temperature),
        borderColor: "#ffeb3b", // Bright yellow line
        backgroundColor: (context) => {
          const chart = context.chart;
          const { ctx, chartArea } = chart;
          if (!chartArea) return null;
          const gradient = ctx.createLinearGradient(
            0,
            chartArea.bottom,
            0,
            chartArea.top
          );
          gradient.addColorStop(0, "rgba(235, 235, 59, 0.1)");
          gradient.addColorStop(1, "rgba(255, 235, 59, 0)");
          return gradient;
        },
        borderWidth: 3.2,
        pointRadius: 3.5,
        fill: true, // Enable fill under the line
        tension: 0.3, // Smooth curve
      },
    ],
  };
 
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: { display: false},
        ticks: { color: "white" },
       
      },
      y: {
        display: true,
        ticks: { color:"white" },
      },
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `${context.parsed.y}°C`,
        },
      },
      datalabels: {
        display: true, // Always display data labels
        color: "#ffeb3b", // Set label color
        align: "top",
        formatter: (value) => `${value}°C`, // Format label with °C
        font: { weight: "bold", size: 12 },
      },
    },
    elements: {
      line: {
        backgroundColor: "rgba(255, 235, 59, 0.2)", // Gradient fill effect
        borderWidth: 2,
      },
    },
  };
 
  return (
    <div className= {`weather-details ${theme === "dark" ? "dark-mode" :"" }`}>
      {/* Current Weather */}
      <div className="main-container">
        <div className="weather-container">
          <div className="current-weather">
            <div className="temperature">{weatherData.temperature}°C</div>
            <div className="weather-icon">
              <img src={selectedDay.icon} alt={selectedDay.weatherCondition} />
            </div>
            <div className="details">
              <p>Humidity: {weatherData.humidity}</p>
              <p>Wind: {weatherData.wind}</p>
            </div>
          </div>
 
          <div className="weather-condition">
            <span className="condition-title">Weather</span>
            <span className="day-condition">
              {selectedDay.weatherCondition}
            </span>
          </div>
 
          {/* Daily Forecast Buttons */}
          <div className="daily-forecast">
            {weatherData.weekly.map((day) => (
              <button
                key={day.day}
                className={`day-button ${
                  selectedDay.day === day.day ? "active" : ""
                } ${theme === "dark" ? "dark-mode" :"" }`}
                onClick={() => handleDayClick(day)}
              >
                <div>{day.day}</div>
                <img src={day.icon} alt={day.weatherCondition} />
                <div className="temp-range">
                  {day.high}° {day.low}°
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="chart-container" >
          {/* Hourly Temperature Chart */}
          <div className={`temperature-chart ${theme === "dark" ? "dark-mode" :"" }`}>
            <Line data={chartData} options={chartOptions} height={150} />
          </div>
        </div>
      </div>
    </div>
  );
};
 
export default WeatherDetails;