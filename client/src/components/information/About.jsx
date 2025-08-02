import React from "react";
import { FaArrowLeft, FaFutbol, FaUsers, FaChartLine } from "react-icons/fa";

const About = () => {
  return (
    <>
      {/* Back Button */}
      <div
              style={{
                position: 'fixed',
                top: '16px',
                left: '16px',
                zIndex: 10,
                backgroundColor: "transparent", // Ensures consistency
                padding: '10px',
                borderRadius: '50%',
              }}
            >
              <button
                onClick={() => {
                  const token = sessionStorage.getItem("token"); // Get token from session storage
                  if (token) {
                    window.location.href = '/main'; // Redirect to '/main' if token exists
                  } else {
                    window.location.href = '/'; // Redirect to '/' if no token exists
                  }
                }}
                style={{
                  backgroundColor: 'transparent',
                  border: '2px solid transparent',
                  padding: '10px',
                  borderRadius: '50%',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'crimson';
                  e.target.style.borderColor = 'crimson';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.borderColor = 'transparent';
                }}
              >
                <FaArrowLeft style={{ color: 'white' }} />
              </button>
            </div>

      {/* Main Content */}
      <div className="bg-black text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/10">
          <h1 className="text-4xl font-bold mb-6 text-center text-white">
            About <span className="text-green-400">TotalFootball</span>
          </h1>

          <p className="text-gray-300 mb-4 text-lg leading-relaxed">
            <FaFutbol className="inline-block mr-2 text-green-400" />
            TotalFootball is a platform built for athletes and coaches to showcase their football journey. Our goal is to empower the football community by providing an interactive space for players to track stats, build digital resumes, and connect with coaches and opportunities across the globe.
          </p>

          <p className="text-gray-300 mb-4 text-lg leading-relaxed">
            <FaUsers className="inline-block mr-2 text-green-400" />
            Whether you're an aspiring footballer or an experienced coach, TotalFootball helps you grow your presence, get discovered, and stay updated with live matches, training tips, and more.
          </p>

          <p className="text-gray-300 text-lg leading-relaxed">
            <FaChartLine className="inline-block mr-2 text-green-400" />
            This project is developed by <span className="text-white font-semibold">Vaibhav Shetti</span> as part of a <span className="text-white">BSc.IT final year</span> submission and a deep passion for both technology and football.
          </p>
        </div>
      </div>
    </>
  );
};

export default About;
