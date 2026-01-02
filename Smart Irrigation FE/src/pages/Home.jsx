import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../components/css/Home.css"

let isLoggedIn=false;
 
const Home = () => {

  const token = localStorage.getItem("token");
  console.log("token ",token)
  if(token||token ==="undefined")
    {
     isLoggedIn=true;
     console.log(isLoggedIn);
    }
  return (
    <>
      <Navbar />
      <div className="home-container">
    
        <motion.div
          className="hero"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Smart Irrigation System</h1>
          <p>Monitor, Automate & Save Water.</p>
        
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <Link to={isLoggedIn ? "/dashboard":"/signup"} className="btn btn-signup">Get Started</Link>

            <Link to="/about" className="btn btn-login">Learn More</Link>
          </motion.div>
          <h3 className="banner">Why Choose our System?</h3>
        </motion.div>
       
       
        <motion.div
        
          className="features"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
            
            
          <motion.div className="feature-box" whileHover={{ scale: 1.1 }}>
            <i className="fas fa-tint"></i>
            <h3>Auto Irrigation</h3>
            <p>Water plants based on soil moisture levels.</p>
          </motion.div>
 
          <motion.div className="feature-box" whileHover={{ scale: 1.1 }}>
            <i className="fas fa-chart-line"></i>
            <h3>Real-Time Monitoring</h3>
            <p>Track temperature, humidity, and water levels.</p>
          </motion.div>
 
          <motion.div className="feature-box" whileHover={{ scale: 1.1 }}>
            <i className="fas fa-bell"></i>
            <h3>Smart Alerts</h3>
            <p>Get instant notifications for critical conditions.</p>
          </motion.div>
        </motion.div>
      </div>
 
      <Footer />
    </>
  );
};
 
export default Home;