import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const Player_details = () => {
  

  const [formData, setFormData] = useState({
    userType: '',
    position: '',
    preferredFoot: '',
    height: '',
    weight: '',
    nationality: '',
    dateOfBirth: '',
    yearsExperience: '',
    teamName: '',
    tacticalFlexibility: '',
    notableAchievements: '',
    contractEndDate: '',
    appearances: '',
    goalsScored: '',
    assists: '',
    cleanSheets: '',
    matchesWon: '',
    injuries: '',
    certifications: '',
    trainingPhilosophy: '',
    playerVideoLinks: '',
    fitnessLevel: '',
    agentContact: '',
    socialMediaLinks: ''
  });
  const [token, setToken] = useState(sessionStorage.getItem('token'));  // Assuming the token is stored in sessionStorage

  useEffect(() => {
    if (!token) {
      console.error("No token found. Please log in.");
      return;  // Exit early if no token is found
    }

    console.log("Received Token:", token);  // ✅ Check if the token exists

    const fetchPlayerDetails = async () => {
      try {
        const response = await axios.get("http://localhost:3001/playerdetails", {
          headers: { Authorization: `Bearer ${token}` }  // Send token in headers
        });

        const playerDetails = response.data;
        
        // Update form data with the fetched player details
        setFormData({
          ...formData,
          userType: playerDetails.userType || '',
          position: playerDetails.position || '',
          preferredFoot: playerDetails.preferredFoot || '',
          height: playerDetails.height || '',
          weight: playerDetails.weight || '',
          nationality: playerDetails.nationality || '',
          dateOfBirth: playerDetails.dateOfBirth || '',
          yearsExperience: playerDetails.yearsExperience || '',
          teamName: playerDetails.teamName || '',
          tacticalFlexibility: playerDetails.tacticalFlexibility || '',
          notableAchievements: playerDetails.notableAchievements || '',
          contractEndDate: playerDetails.contractEndDate || '',
          appearances: playerDetails.appearances || '',
          goalsScored: playerDetails.goalsScored || '',
          assists: playerDetails.assists || '',
          cleanSheets: playerDetails.cleanSheets || '',
          matchesWon: playerDetails.matchesWon || '',
          injuries: playerDetails.injuries || '',
          certifications: playerDetails.certifications || '',
          trainingPhilosophy: playerDetails.trainingPhilosophy || '',
          playerVideoLinks: playerDetails.playerVideoLinks || '',
          fitnessLevel: playerDetails.fitnessLevel || '',
          agentContact: playerDetails.agentContact || '',
          socialMediaLinks: playerDetails.socialMediaLinks || ''
        });
      } catch (error) {
        console.error('Error fetching player details:', error);
      }
    };

    fetchPlayerDetails();
  }, [token]);  // Re-run the effect when the token changes

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = sessionStorage.getItem('token');
    if (!token) {
      alert('You must log in first!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/playerdetails', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      alert('Player details saved successfully!');
      console.log(response.data);
      navigate("/main");
    } catch (error) {
      alert('Failed to save player details. Please try again.');
      console.error('Axios Error:', error.response?.data || error.message);
    }
  };

  const navigate = useNavigate(); // Hook to handle navigation



  return (
    <div className='bg-[#000000]'>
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
    <div className="container mx-auto p-6 ">
  <div className="flex justify-start mb-6">
  <h1 className="text-2xl font-bold mb-4" style={{ color: "#b8b8b8" }}>Player Details</h1>
  </div>
  <form onSubmit={handleSubmit} className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="userType" className="block text-sm font-semibold text-gray-300">User Type</label>
        <select id="userType" name="userType" value={formData.userType} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white">
          <option value="">Select</option>
          <option value="Player">Player</option>
          <option value="Coach">Coach</option>
        </select>
      </div>

      <div>
        <label htmlFor="position" className="block text-sm font-semibold text-gray-300">Position or Role</label>
        <select id="position" name="position" value={formData.position} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white">
          <option value="">Select</option>
          <option value="Attacker">Attacker</option>
          <option value="Midfield">Midfield</option>
          <option value="Defender">Defender</option>
          <option value="Goalkeeper">Goalkeeper</option>
        </select>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="preferredFoot" className="block text-sm font-semibold text-gray-300">Preferred Foot</label>
        <select id="preferredFoot" name="preferredFoot" value={formData.preferredFoot} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white">
          <option value="">Select</option>
          <option value="Left">Left</option>
          <option value="Right">Right</option>
          <option value="Both">Both</option>
        </select>
      </div>

      <div>
        <label htmlFor="height" className="block text-sm font-semibold text-gray-300">Height (in cm)</label>
        <input type="number" id="height" name="height" value={formData.height} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="weight" className="block text-sm font-semibold text-gray-300">Weight (in kg)</label>
        <input type="number" id="weight" name="weight" value={formData.weight} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>

      <div>
        <label htmlFor="nationality" className="block text-sm font-semibold text-gray-300">Nationality</label>
        <input type="text" id="nationality" name="nationality" value={formData.nationality} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-gray-300">Date of Birth</label>
        <input type="date" id="dateOfBirth" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>

      <div>
        <label htmlFor="yearsExperience" className="block text-sm font-semibold text-gray-300">Years of Experience</label>
        <input type="number" id="yearsExperience" name="yearsExperience" value={formData.yearsExperience} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div>
      <label htmlFor="teamName" className="block text-sm font-semibold text-gray-300">Team Name</label>
      <input type="text" id="teamName" name="teamName" value={formData.teamName} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
    </div>

    <div className="space-y-6">
      <div>
        <label htmlFor="tacticalFlexibility" className="block text-sm font-semibold text-gray-300">Tactical Flexibility</label>
        <input type="text" id="tacticalFlexibility" name="tacticalFlexibility" value={formData.tacticalFlexibility} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>

      <div>
        <label htmlFor="notableAchievements" className="block text-sm font-semibold text-gray-300">Notable Achievements</label>
        <textarea id="notableAchievements" name="notableAchievements" value={formData.notableAchievements} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>

      <div>
        <label htmlFor="contractEndDate" className="block text-sm font-semibold text-gray-300">Contract End Date</label>
        <input type="date" id="contractEndDate" name="contractEndDate" value={formData.contractEndDate} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="appearances" className="block text-sm font-semibold text-gray-300">Appearances</label>
        <input type="number" id="appearances" name="appearances" value={formData.appearances} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>

      <div>
        <label htmlFor="goalsScored" className="block text-sm font-semibold text-gray-300">Goals Scored</label>
        <input type="number" id="goalsScored" name="goalsScored" value={formData.goalsScored} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="assists" className="block text-sm font-semibold text-gray-300">Assists</label>
        <input type="number" id="assists" name="assists" value={formData.assists} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
      <div>
        <label htmlFor="cleanSheets" className="block text-sm font-semibold text-gray-300">Clean Sheets</label>
        <input type="number" id="cleanSheets" name="cleanSheets" value={formData.cleanSheets} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="matchesWon" className="block text-sm font-semibold text-gray-300">Matches Won</label>
        <input type="number" id="matchesWon" name="matchesWon" value={formData.matchesWon} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
      <div>
        <label htmlFor="injuries" className="block text-sm font-semibold text-gray-300">Injuries</label>
        <input type="text" id="injuries" name="injuries" value={formData.injuries} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="certifications" className="block text-sm font-semibold text-gray-300">Certifications</label>
        <input type="text" id="certifications" name="certifications" value={formData.certifications} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
      <div>
        <label htmlFor="trainingPhilosophy" className="block text-sm font-semibold text-gray-300">Training Philosophy</label>
        <textarea id="trainingPhilosophy" name="trainingPhilosophy" value={formData.trainingPhilosophy} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label htmlFor="playerVideo" className="block text-sm font-semibold text-gray-300">Player Video Link</label>
        <input type="url" id="playerVideo" name="playerVideo" value={formData.playerVideo} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
      <div>
        <label htmlFor="coachProfile" className="block text-sm font-semibold text-gray-300">Coach Profile</label>
        <input type="url" id="coachProfile" name="coachProfile" value={formData.coachProfile} onChange={handleChange} className="mt-2 p-3 w-full border border-gray-600 rounded-lg focus:ring-2 focus:ring-[#dc143c] bg-gray-900 text-white" />
      </div>
    </div>

    <div className="text-center mt-6">
      <button type="submit" className="w-full bg-[#dc143c] text-white p-3 rounded-lg focus:ring-2 focus:ring-[#dc143c] focus:ring-offset-2 hover:bg-[#ff1493]">
        Save Details
      </button>
    </div>
  </form>
</div>
</div>
  );
};

export default Player_details;
