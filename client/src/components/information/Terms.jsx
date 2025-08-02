import React from "react";
import { FaCheckCircle, FaExclamationTriangle, FaArrowLeft } from "react-icons/fa";

const Terms = () => {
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
        <div className="bg-black text-white min-h-screen py-10 px-4">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-white/10">
            <h1 className="text-4xl font-bold mb-6 text-center text-white">Terms and Conditions</h1>
            
            <p className="text-gray-300 mb-4 text-lg leading-relaxed">
            By using <span className="text-green-400 font-semibold">TotalFootball</span>, you agree to the following terms and conditions:
            </p>

            <ul className="list-none space-y-4 mb-6 text-gray-300">
            <li className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-1" />
                You must provide accurate and complete information during registration.
            </li>
            <li className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-1" />
                You are responsible for maintaining the confidentiality of your account.
            </li>
            <li className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-1" />
                All content you upload must be respectful, legal, and not violate any rights.
            </li>
            <li className="flex items-start gap-3">
                <FaCheckCircle className="text-green-400 mt-1" />
                We reserve the right to modify or terminate services at any time.
            </li>
            <li className="flex items-start gap-3">
                <FaExclamationTriangle className="text-yellow-400 mt-1" />
                Unauthorized use or access to the system may result in suspension or ban.
            </li>
            </ul>

            <p className="text-gray-400 text-sm">
            These terms may be updated occasionally. Please review them regularly to stay informed.
            </p>
        </div>
        </div>
    </>
  );
};

export default Terms;
