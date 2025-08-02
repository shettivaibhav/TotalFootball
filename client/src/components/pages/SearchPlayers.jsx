import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const SearchPlayers = () => {
  const [players, setPlayers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUserType, setSelectedUserType] = useState('');
  const [selectedPosition, setSelectedPosition] = useState('');
  const [teamNameFilter, setTeamNameFilter] = useState('');

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await axios.get('http://localhost:3001/players');
        setPlayers(response.data);
      } catch (error) {
        console.error('Error fetching players:', error);
      }
    };

    fetchPlayers();
  }, []);

  const filteredPlayers = players.filter(player => {
    const name = player.name ? player.name.toLowerCase() : '';
    const userType = player.userType ? player.userType.toLowerCase() : '';
    const position = player.position ? player.position.toLowerCase() : '';
    const teamName = player.teamName ? player.teamName.toLowerCase() : '';
    const query = searchQuery.toLowerCase();
    const teamQuery = teamNameFilter.toLowerCase();

    const matchesName = name.includes(query);
    const matchesUserType = selectedUserType ? userType === selectedUserType.toLowerCase() : true;
    const matchesPosition = selectedPosition ? position === selectedPosition.toLowerCase() : true;
    const matchesTeamName = teamName.includes(teamQuery);

    return matchesName && matchesUserType && matchesPosition && matchesTeamName;
  });

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4" style={{ color: "#b8b8b8" }}>Player List</h1>

      <div className="mb-4 flex flex-col md:flex-row gap-4">
        {/* Search by Name */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border border-gray-300 bg-black text-[#b8b8b8] placeholder-[#b8b8b8] rounded"
          placeholder="Search by name..."
        />

        {/* userType Dropdown */}
        <select
          value={selectedUserType}
          onChange={(e) => setSelectedUserType(e.target.value)}
          className="p-2 border border-gray-300 bg-black text-[#b8b8b8] rounded"
        >
          <option value="">All User Types</option>
          <option value="Player">Player</option>
          <option value="Coach">Coach</option>
        </select>

        {/* Team Name Input */}
        <input
          type="text"
          value={teamNameFilter}
          onChange={(e) => setTeamNameFilter(e.target.value)}
          className="p-2 border border-gray-300 bg-black text-[#b8b8b8] placeholder-[#b8b8b8] rounded"
          placeholder="Search by Team Name..."
        />

        {/* Position Dropdown */}
        <select
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
          className="p-2 border border-gray-300 bg-black text-[#b8b8b8] rounded"
        >
          <option value="">All Positions</option>
          <option value="Attacker">Attacker</option>
          <option value="Midfield">Midfield</option>
          <option value="Defender">Defender</option>
          <option value="Goalkeeper">Goalkeeper</option>
        </select>
      </div>

      <div className="container my-4 max-w-6xl ml-auto mr-0">
        <div className="bg-black shadow-md rounded-lg border border-black overflow-hidden">
          <div className="max-h-[calc(100vh-150px)] overflow-y-auto scrollbar-thin scrollbar-thumb-[#dc143c] scrollbar-track-black">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-10" style={{ backgroundColor: "#dc143c" }}>
                <tr>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">Name</th>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">User Type</th>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">Date of Birth</th>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">Position</th>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">Club</th>
                  <th className="p-4 text-left text-white font-semibold border-b border-black">View Profile</th>
                </tr>
              </thead>
              <tbody>
                {filteredPlayers.map((player) => (
                  <tr key={player._id} className="hover:bg-[#333] transition">
                    <td className="p-4 text-[#b8b8b8] border-b border-black">{player.name}</td>
                    <td className="p-4 text-[#b8b8b8] border-b border-black">{player.userType}</td>
                    <td className="p-4 text-[#b8b8b8] border-b border-black">{new Date(player.dateOfBirth).toLocaleDateString()}</td>
                    <td className="p-4 text-[#b8b8b8] border-b border-black">{player.position}</td>
                    <td className="p-4 text-[#b8b8b8] border-b border-black">{player.teamName}</td>
                    <td className="p-4 border-b border-black">
                      <Link to={`/cardresume/${player._id}`} className="text-blue-600 hover:underline font-medium">
                        View Profile
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPlayers;
