import { useEffect, useState } from "react";
import axios from "axios";
import { FaArrowLeft } from 'react-icons/fa';

const Standings = () => {
  const [standings, setStandings] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "https://football-highlights-api.p.rapidapi.com/standings?leagueId=33973&season=2023"; // Replace with correct endpoint
  const API_KEY = "6f3d8009bamsh381bb996202f7a9p134019jsn46a9a21bbdf7"; // Replace with your actual API key

  useEffect(() => {
    const fetchStandings = async () => {
      try {
        const response = await axios.get(API_URL, {
          headers: {
            "x-rapidapi-host": "football-highlights-api.p.rapidapi.com",
            "x-rapidapi-key": API_KEY,
          },
        });

        // Extract standings data from response
        const data = response.data.groups[0].standings;
        setStandings(data);
      } catch (error) {
        console.error("Error fetching standings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStandings();
  }, []);

  // Ensure the body has the background color
  useEffect(() => {
    document.body.style.backgroundColor = "#181717";
  }, []);

  return (
    <div style={{ background: "#181717", minHeight: "100vh", color: "white" }}>
      {/* Back Button */}
      <div
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 10,
          backgroundColor: "#181717", // Ensures consistency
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

      {/* Content area */}
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", marginTop: "70px" }}>
        <h2 style={{
          fontFamily: "'Gill Sans Extrabold', sans-serif",
          fontSize: "50px",
          fontWeight: "bold",
          color: "white",
          letterSpacing: "2px",
        }}>Premier League Standings</h2>
        <br />
        {loading ? (
          <p>Loading standings...</p>
        ) : (
          <table border="1" cellPadding="10" style={{ color: "white", width: "100%", textAlign: "center" }}>
            <thead style={{ fontSize: "20px" }}>
              <tr>
                <th>Position</th>
                <th>Team</th>
                <th>Logo</th>
                <th>Points</th>
                <th>Wins</th>
                <th>Draws</th>
                <th>Losses</th>
                <th>Goals Scored</th>
                <th>Goals Conceded</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((team) => (
                <tr key={team.team.id}>
                  <td>{team.position}</td>
                  <td>{team.team.name}</td>
                  <td>
                    <img src={team.team.logo} alt={team.team.name} width="40" height="40" />
                  </td>
                  <td>{team.points}</td>
                  <td>{team.total.wins}</td>
                  <td>{team.total.draws}</td>
                  <td>{team.total.loses}</td>
                  <td>{team.total.scoredGoals}</td>
                  <td>{team.total.receivedGoals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Standings;
