import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import "../components/css/Login.css";
import axios from "axios";
import CONFIG from "../config";
import { ToastContainer, toast } from "react-toastify";
 
const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  
 const navigate= useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
const response = await axios.post(CONFIG.FORGET_PASSWORD, { email });

      toast.success("OTP sent to your email!");
      setTimeout(() => navigate("/verify-otp",{state:{email}}), 2000);
    } catch (error) {
      toast.error("Failed to send OTP. Try again.");
    }
  };
 
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <div className="login-left-content">
            <h2>
              <Link className="Header" to="/">Smart Irrigation</Link>
            </h2>
            <p>Reset Your Password</p>
          </div>
        </div>
        <div className="login-right">
          <h2>Forget Password</h2>
          <p>Enter your email to receive a reset OTP.</p>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <button type="submit" className="login-btn">
              Send OTP
            </button>

          </form>
          <p><Link to="/login">Back to Login</Link></p>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};
 
export default ForgetPassword;