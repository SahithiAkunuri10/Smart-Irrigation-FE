import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import CONFIG from "../config";
 
const VerifyOTP = () => {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || ""; 
  console.log(email);

  useEffect(()=>{
    if(!email){
      navigate("/forget-password");
    }
  });

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
await axios.post(CONFIG.VERIFY_OTP, { email, otp });

      toast.success("OTP Verified Successfully!");
      navigate("/reset-password", { state: { email } });
    } catch (error) {
      toast.error("Invalid OTP. Try again.");
    }
  };
 
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <div className="login-left-content">
            <h2><Link className="Header" to="/">Smart Irrigation</Link></h2>
            <p>Verify OTP</p>
          </div>
        </div>
        <div className="login-right">
          <h2>Enter OTP</h2>
          <p>Check your email for the OTP.</p>
          <form onSubmit={handleVerify}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Verify OTP
            </button>
          </form>
          <p><Link to="/forget-password">Resend OTP</Link></p>
        </div>
      </div>
      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};
 
export default VerifyOTP;