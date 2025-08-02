import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';


const Resume = () => {
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const token = sessionStorage.getItem("token"); // Retrieve token from local storage
  console.log("Token:", token);

  const handleOk = () => {
    navigate('/main'); // Navigate to the playerdetails page
  };

  useEffect(() => {
    if (!token) {
      console.error("No token found. Please log in.");
    } else {
      console.log("Received Token:", token);  // ✅ Check if the token exists
    }

    axios
      .get("http://localhost:3001/resume", {
        headers: { Authorization: `Bearer ${token}` }, // Send token in headers
      })
      .then((response) => {
        setPlayer(response.data);
      })
      .catch((error) => {
        console.error("Error fetching player data:", error);
      });
  }, [token]);

  if (!player) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <p className="text-gray-600 text-lg">Loading player details...</p>
      </div>
    );
  }

  return (
    <div className=" mx-auto p-6 bg-[#100000]">
      {/* Back button */}
      <div
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 10,
          padding: '10px',
          borderRadius: '50%',
        }}
      >
        <button
          onClick={() => window.location.href = '/main'}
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
      <h1 className="text-2xl font-bold mb-4" style={{ color: "#b8b8b8", textAlign:"center" }}>Your Resume</h1>
      
      {/* Profile Section */}
      <div className="bg-[#dc143c] text-white text-center p-6 rounded-lg shadow-lg max-w-3xl mx-auto">
        <h3 className="text-3xl font-semibold">{player.name}</h3>
        <p className="text-lg">{player.userType}</p>
      </div>

      {/* Details Section */}
      <div className="bg-black shadow-lg rounded-lg p-6 max-w-3xl mx-auto mt-6">
        <h3 className="text-2xl font-semibold text-white mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8]">
          <p><strong>Email:</strong> {player.email}</p>
          <p><strong>Position:</strong> {player.position}</p>
          <p><strong>Preferred Foot:</strong> {player.preferredFoot}</p>
          <p><strong>Height:</strong> {player.height} cm</p>
          <p><strong>Weight:</strong> {player.weight} kg</p>
          <p><strong>Nationality:</strong> {player.nationality}</p>
          <p><strong>Date of Birth:</strong> {new Date(player.dateOfBirth).toLocaleDateString()}</p>
          <p><strong>Years of Experience:</strong> {player.yearsExperience}</p>
          <p><strong>Team Name:</strong> {player.teamName}</p>
          <p><strong>Contract End Date:</strong> {new Date(player.contractEndDate).toLocaleDateString()}</p>
          <p><strong>Tactical Flexibility:</strong> {player.tacticalFlexibility}</p>
        </div>

        <hr style={{ border: "none", height: "2px", backgroundColor: "#b8b8b8", margin: "20px 0" }} />


        {/* Statistics Section */}
        <h3 className="text-xl font-semibold text-white">Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8] mt-4">
          <p><strong>Appearances:</strong> {player.appearances}</p>
          <p><strong>Goals Scored:</strong> {player.goalsScored}</p>
          <p><strong>Assists:</strong> {player.assists}</p>
          <p><strong>Clean Sheets:</strong> {player.cleanSheets}</p>
          <p><strong>Matches Won:</strong> {player.matchesWon}</p>
        </div>

        <hr style={{ border: "none", height: "2px", backgroundColor: "#b8b8b8", margin: "20px 0" }} />

        {/* Additional Info Section */}
        <h3 className="text-xl font-semibold text-white">Additional Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8] mt-4 my-20">
          <p><strong>Injuries:</strong> {player.injuries || "None"}</p>
          <p><strong>Certifications:</strong> {player.certifications || "None"}</p>
          <p><strong>Training Philosophy:</strong> {player.trainingPhilosophy || "N/A"}</p>
          <p><strong>Fitness Level:</strong> {player.fitnessLevel}</p>
          <p><strong>Agent Contact:</strong> {player.agentContact}</p>
          <p><strong>Social Media Links:</strong> {player.socialMediaLinks}</p>
        </div>

        {/* Video Link */}
        {player.playerVideoLinks && (
          <div className="mt-4">
            <h3 className="text-xl font-semibold text-gray-800">Player Videos</h3>
            <a
              href={player.playerVideoLinks}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#dc143c] underline"
            >
              Watch Videos
            </a>
          </div>
        )}
        
        {/* OK Button to Navigate to Main Page */}
        <div className="flex justify-center mt-6">
          <button
            onClick={handleOk}
            className="bg-[#dc143c] hover:bg-[#ff4f5e] text-white font-bold py-2 px-6 rounded-lg transition duration-300"
          >
            OK
          </button>
        </div>
        
      </div>
    </div>

  );
};

export default Resume;
