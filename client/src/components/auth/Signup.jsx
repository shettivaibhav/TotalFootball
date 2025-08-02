import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
import authbg from '@/images/authbg.JPG';

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/register", {
        name,
        email,
        password,
      });
      if (response.data === "Success") {
        navigate("/login");
      } else {
        setError(response.data.message || "Registration failed!");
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
          onClick={() => navigate("/")}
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
        <h1 className="text-2xl font-semibold text-center mb-4"  style={{
              fontSize: "35px",
              fontWeight: "bold",
              color: "#d3d3d3",
              textAlign: "center",
              fontFamily: "'Georgia', serif",
            }}>Create an Account</h1>
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Enter Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-white text-white bg-transparent"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-4">
            <input
              type="email"
              placeholder="Enter Email"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-white text-white bg-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-6 relative">
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-white text-white bg-transparent"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#dc143c] text-white py-2 rounded-md border border-[#dc143c] 
                      hover:scale-105 transition-transform duration-300"
          >
            Register
          </button>
        </form>

        <div className="text-center mt-4">
          <span className="text-sm text-gray-500">Already have an account? </span>
          <Link to="/login" className="text-[#dc143c] hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;