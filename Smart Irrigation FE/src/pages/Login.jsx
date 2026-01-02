import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../components/css/Login.css";
import axios from "axios";
import CONFIG from "../config";
 
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";
const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
 
  const navigate = useNavigate();
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    try{
      const response = await axios.post(CONFIG.LOGIN,formData,{
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("Login Successfull",response.data);
      if(response.data){
 
        localStorage.setItem("token",response.data);
        toast.success("Login Successful")
        setTimeout(() => navigate("/dashboard",{state:{formData}}), 2000);
      }
      else{
        console.log("No token received from API");
      }
    }
    catch(error){
      console.error("Login Error",error.response);
      if(error.response && error.response.status===400){
        const errorMessage = error.response.data;
        Object.values(errorMessage).forEach((msg)=>{
          toast.error(msg);
        })
      }
      else{
        toast.error("Something went wrong")
      }
    }
  };
  return (
   
    <div className="login-container">
      <div className="login-box">
        <div className="login-left">
          <div className="login-left-content">
            <h2><Link className="Header" to="/">Smart Irrigation</Link></h2>
            <p>Welcome Back!</p>
          </div>
        </div>
        <div className="login-right">
          <h2>Welcome</h2>
          <p>Log in to your account to continue</p>
          <form onSubmit={handleSubmit}>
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
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Log In
            </button>
          </form>
          <p>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
          <p className="forget"><Link to="/forget-password">Forgot your password?</Link></p>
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
export default Login;