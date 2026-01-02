import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../components/css/Signup.css";
import Select from "react-select";
import axios from "axios";
import CONFIG from "../config.js";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    location: "",
    password: "",
  });

  const [cities, setCities] = useState([]); // State to store city list
  // Fetch city list from API
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const response = await axios.get(
          "http://api.geonames.org/searchJSON?country=IN&featureClass=P&maxRows=100&username=antonychristos83"
        );
        const cityOptions = response.data.geonames.map((city) => ({
          value: city.name,
          label: city.name,
        }));
        setCities(cityOptions);
      } catch (error) {
        console.error("Error fetching cities:", error);
        toast.error("Failed to load cities!");
      }
    };

    fetchCities();
  }, []);

  const navigate = useNavigate();

  const handleCityChange = (selectedOption) => {
    setFormData({ ...formData, location: selectedOption.value });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Signup Data:", formData);
    try {
      const response = await axios.post(CONFIG.SIGN_UP, formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Registration successful", response.data);
      navigate("/login");
    } catch (error) {
      console.log("Error during registration", error);
      if (error.response && error.response.status === 400) {
        const errorMessage = error.response.data;
        Object.values(errorMessage).forEach((msg) => {
          toast.error(msg);
        });
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-box">
        <div className="signup-left">
          <div className="signup-left-content">
            <h2>Why Smart Irrigation?</h2>
            <p>🌱 Sensor collect data</p>
            <p>⚙️ Analyzes Moisture & Weather</p>
            <p>🔔 Alerts & Automation Trigger</p>
            <p>💧 Smart Irrigation saves Water</p>
          </div>
        </div>

        <div className="signup-right">
          <h2>Create Account</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <Select
                options={cities}
                placeholder="Select a City"
                value={cities.find(
                  (option) => option.value === formData.location
                )}
                onChange={handleCityChange}
                className="react-select-container"
                classNamePrefix="react-select"
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="signup-btn">
              Sign Up
            </button>
          </form>
          <p>
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default Signup;
