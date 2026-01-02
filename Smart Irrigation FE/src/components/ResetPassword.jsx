import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../components/css/Login.css";
import axios from "axios";
import CONFIG from "../config";
import { ToastContainer, toast } from "react-toastify";
 
const ResetPassword = () => {
  const [formData, setFormData] = useState({ newPassword: "", confirmPassword: "" });
  const navigate = useNavigate();
  const location= useLocation();
  const email = location.state?.email || "";
  console.log(email);

  useEffect(()=>{
    if(!email){
      navigate("/forget-password");
    }
  });
 
  const handleChange = (e) => {
setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
 
    try {
    const response = {
     email,
     newPassword:formData.newPassword,
     confirmPassword:formData.confirmPassword
    };

      await axios.post(CONFIG.RESET_PASSWORD, response);
      toast.success("Password reset successful! Redirecting to login...");
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      toast.error("Failed to reset password. Try again.");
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
            <p>Set a New Password</p>
          </div>
        </div>
        <div className="login-right">
          <h2>Reset Password</h2>
          <p>Enter your new password below.</p>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="password"
                name="newPassword"
                placeholder="New Password"
                value={formData.newPassword}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Reset Password
            </button>
          </form>
          <p><Link to="/login">Back to Login</Link></p>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};
 
export default ResetPassword;