import React, { useEffect, useState } from 'react';
import './MatchInfo.css'; // For custom styling

const MatchInfo = () => {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/match-schedules')
      .then((response) => response.json())
      .then((data) => setMatches(data))
      .catch((error) => console.error('Error fetching match data:', error));
  }, []);

  const openModal = (match) => {
    setSelectedMatch(match);
  };

  const closeModal = () => {
    setSelectedMatch(null);
  };

  return (
    <div>
      <h1>Match Schedules</h1>
      <div className="match-cards">
        {matches.map((match) => (
          <div
            key={match.Fixture_ID}
            className="match-card"
            onClick={() => openModal(match)}
          >
            <h3>Fixture ID: {match.Fixture_ID}</h3>
            <p>Home Team ID: {match.Home_Team_ID}</p>
            <p>Away Team ID: {match.Away_Team_ID}</p>
          </div>
        ))}
      </div>

      {selectedMatch && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Match Details</h2>
            <p><strong>Fixture ID:</strong> {selectedMatch.Fixture_ID}</p>
            <p><strong>Home Team ID:</strong> {selectedMatch.Home_Team_ID}</p>
            <p><strong>Away Team ID:</strong> {selectedMatch.Away_Team_ID}</p>
            <p><strong>Stadium ID:</strong> {selectedMatch.Stadium_ID}</p>
            <p><strong>Referee ID:</strong> {selectedMatch.Referee_ID}</p>
            <p><strong>Fixture Date:</strong> {selectedMatch.Fixture_Date}</p>
            <p><strong>Fixture Time:</strong> {selectedMatch.Fixture_Time}</p>
            <p><strong>Attendance:</strong> {selectedMatch.Attendance}</p>

            <p><strong>Home Score:</strong> {selectedMatch.Home_Score}</p>
            <p><strong>Away Score:</strong> {selectedMatch.Away_Score}</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MatchInfo;
