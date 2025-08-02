import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa"; // Importing the back arrow icon
import authbg from "@/images/authbg.JPG";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Both fields are required!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3001/login", {
        email,
        password,
      });
      if (response.data.success) {
        sessionStorage.setItem("token", response.data.token);
        navigate("/main");
      } else {
        setError(response.data.message || "Login failed!");
      }
    } catch (err) {
      setError("An error occurred. Please try again later.");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-start pl-10 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${authbg})` }}
    >
      {/* Back Button */}
      <div
        style={{
          position: "fixed",
          top: "16px",
          left: "16px",
          zIndex: 10,
          padding: "10px",
          borderRadius: "50%",
        }}
      >
        <button
          onClick={() => {
            const token = sessionStorage.getItem("token");
            window.location.href = token ? "/main" : "/";
          }}
          style={{
            backgroundColor: "transparent",
            border: "2px solid transparent",
            padding: "10px",
            borderRadius: "50%",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "crimson";
            e.target.style.borderColor = "crimson";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.borderColor = "transparent";
          }}
        >
          <FaArrowLeft style={{ color: "white" }} />
        </button>
      </div>

      <div className="w-full max-w-sm bg-black p-8 rounded-lg shadow-lg">
        <h1
          className="text-2xl font-semibold text-center mb-4"
          style={{
            fontSize: "35px",
            fontWeight: "bold",
            color: "#d3d3d3",
            textAlign: "center",
            fontFamily: "'Georgia', serif",
          }}
        >
          Welcome Back!
        </h1>
        <p className="text-sm text-center text-gray-500 mb-4">
          Please enter your credentials
        </p>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-white text-white bg-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-4 relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter Password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-white text-white bg-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-[#dc143c] text-white py-2 rounded-md border border-[#dc143c] 
                      hover:scale-105 transition-transform duration-300"
          >
            Log In
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-sm text-gray-500">Don't have an account? </span>
          <Link to="/register" className="text-[#dc143c] hover:underline">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
