import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';


const CardResume = () => {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);

  useEffect(() => {
    const fetchPlayer = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/cardresume/${id}`);
        setPlayer(response.data);
      } catch (error) {
        console.error('Error fetching player details:', error);
      }
    };

    fetchPlayer();
  }, [id]);

  if (!player) {
    return <p>Loading...</p>;
  }

  // Function to open Gmail with pre-filled email
  const handleContactClick = () => {
    if (!player.email) {
      alert("Email not available for this player.");
      return;
    }

    const subject = `We’re Interested in You, ${player.name}!`;
    const body = `Dear ${player.name},\n\nI came across your profile on TotalFootball and was really impressed with your skills and achievements. Your performance as a ${player.position} caught my attention, and I’d love to connect with you.\n\nLooking forward to hearing from you!`;

    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(player.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink, "_blank");
  };

  return (
    <div className="mx-auto p-6 bg-[#100000]">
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

      <h1 className="text-2xl font-bold mb-4" style={{ color: "#b8b8b8", textAlign: "center" }}>Player Profile</h1>

      {/* Profile Section */}
      <div className="bg-[#dc143c] text-white text-center p-6 rounded-lg shadow-lg max-w-3xl mx-auto">
        <h3 className="text-3xl font-semibold">{player.name}</h3>
        <p className="text-lg">{player.userType}</p>
      </div>

      

      {/* Personal Information */}
      <div className="bg-black shadow-lg rounded-lg p-6 max-w-3xl mx-auto mt-6">
        <h3 className="text-2xl font-semibold text-white mb-4">Personal Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8]">
          {player.dateOfBirth && <p><strong>Date of Birth:</strong> {new Date(player.dateOfBirth).toLocaleDateString()}</p>}
          {player.nationality && <p><strong>Nationality:</strong> {player.nationality}</p>}
          {player.height && <p><strong>Height:</strong> {player.height} cm</p>}
          {player.weight && <p><strong>Weight:</strong> {player.weight} kg</p>}
          {player.preferredFoot && <p><strong>Preferred Foot:</strong> {player.preferredFoot}</p>}
        </div>

        <hr style={{ border: "none", height: "2px", backgroundColor: "#b8b8b8", margin: "20px 0" }} />

        {/* Career Information */}
        <h3 className="text-xl font-semibold text-white">Career Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8] mt-4">
          {player.position && <p><strong>Position:</strong> {player.position}</p>}
          {player.teamName && <p><strong>Team Name:</strong> {player.teamName}</p>}
          {player.yearsExperience && <p><strong>Years of Experience:</strong> {player.yearsExperience}</p>}
          {player.tacticalFlexibility && <p><strong>Tactical Flexibility:</strong> {player.tacticalFlexibility}</p>}
          {player.contractEndDate && <p><strong>Contract End Date:</strong> {new Date(player.contractEndDate).toLocaleDateString()}</p>}
        </div>

        <hr style={{ border: "none", height: "2px", backgroundColor: "#b8b8b8", margin: "20px 0" }} />

        {/* Contact Information */}
        <h3 className="text-xl font-semibold text-white">Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[#b8b8b8] mt-4">
          {player.email && <p><strong>Email:</strong> {player.email}</p>}
          {player.agentContact && <p><strong>Agent Contact:</strong> {player.agentContact}</p>}
          {player.socialMediaLinks && <p><strong>Social Media:</strong> {player.socialMediaLinks}</p>}
        </div>
      </div>
      {/* Contact Button */}
      <div className="flex justify-center mt-6">
        <button
          onClick={handleContactClick}
          style={{
            backgroundColor: '#181717',
            border: '2px solid transparent',
            padding: '10px 20px',
            borderRadius: '20px',
            transition: 'all 0.3s ease',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = 'crimson';
            e.target.style.borderColor = 'crimson';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#181717';
            e.target.style.borderColor = 'transparent';
          }}
        >
          Contact
        </button>
      </div>
    </div>
  );
};

export default CardResume;
