import React from "react";
import { FaLock, FaUserShield, FaDatabase, FaArrowLeft } from "react-icons/fa";

const Privacy = () => {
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
            <h1 className="text-4xl font-bold mb-6 text-center text-white">Privacy Policy</h1>

            <p className="text-gray-300 mb-4 text-lg leading-relaxed">
            <FaLock className="inline-block mr-2 text-green-400" />
            <span>TotalFootball is committed to protecting your privacy. Here’s how we handle your data:</span>
            </p>

            <ul className="list-none space-y-4 mb-6 text-gray-300">
            <li className="flex items-start gap-3">
                <FaDatabase className="text-green-400 mt-1" />
                We collect basic information like your name, email, stats, and club details for your profile.
            </li>
            <li className="flex items-start gap-3">
                <FaUserShield className="text-green-400 mt-1" />
                Your data will never be sold or shared with third parties without your consent.
            </li>
            <li className="flex items-start gap-3">
                <FaUserShield className="text-green-400 mt-1" />
                We use your information to personalize your experience and improve platform performance.
            </li>
            <li className="flex items-start gap-3">
                <FaLock className="text-green-400 mt-1" />
                All data is stored securely and used responsibly.
            </li>
            <li className="flex items-start gap-3">
                <FaUserShield className="text-green-400 mt-1" />
                You can contact us to request deletion or modification of your data at any time.
            </li>
            </ul>

            <p className="text-gray-400 text-sm">
            This policy may be updated over time. Continued use of <span className="text-green-400">TotalFootball</span> means you agree to the latest changes.
            </p>
        </div>
        </div>
    </>
  );
};

export default Privacy;
