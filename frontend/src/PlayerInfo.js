import React, { useEffect, useState } from 'react';
import './PlayerInfo.css';

const PlayerInfo = () => {
  const [players, setPlayers] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/player-info')
      .then((response) => response.json())
      .then((data) => setPlayers(data))
      .catch((error) => console.error('Error fetching player data:', error));
  }, []);

  const handleCardClick = (player) => {
    setSelectedPlayer(player);
  };

  const handleCloseModal = () => {
    setSelectedPlayer(null);
  };

  const getPlayerImage = (playerId) => {
    try {
      return require(`./img/player-info/${playerId}.jpeg`);
    } catch (error) {
      console.error(`Image not found for player ID: ${playerId}`);
    }
  };

  return (
    <div className="player-container">
      <h1>Player Information</h1>
      <div className="player-cards">
        {players.map((player) => (
          <div
            key={player.Player_ID}
            className="player-card"
            onClick={() => handleCardClick(player)}
          >
            <img
              src={getPlayerImage(player.Player_ID)}
              alt={player.Player_Name}
              className="player-image"
            />
            <h3>{player.Player_Name}</h3>
            <p className="p1">National Team: {player.National_Team}</p>
            <p className="p1">Jersey Number: {player.Jersey_Number}</p>
          </div>
        ))}
      </div>

      {selectedPlayer && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={handleCloseModal}>&times;</span>
            <h2>{selectedPlayer.Player_Name}</h2>
            <p><strong>Date of Birth:</strong> {selectedPlayer.DOB}</p>
            <p><strong>Nationality:</strong> {selectedPlayer.Nationality}</p>
            <p><strong>National Team:</strong> {selectedPlayer.National_Team}</p>
            <p><strong>Jersey Number:</strong> {selectedPlayer.Jersey_Number}</p>
            <p><strong>Position:</strong> {selectedPlayer.Position}</p>
            <p><strong>Strong Foot:</strong> {selectedPlayer.Strong_Foot}</p>
            <p><strong>Matches Played:</strong> {selectedPlayer.Matches_Played}</p>
            <p><strong>Minutes Played:</strong> {selectedPlayer.Minutes_Played}</p>
            <p><strong>Goals:</strong> {selectedPlayer.Goals}</p>
            <p><strong>Assists:</strong> {selectedPlayer.Assists}</p>
            <p><strong>Yellow Cards:</strong> {selectedPlayer.Yellow_Cards}</p>
            <p><strong>Red Cards:</strong> {selectedPlayer.Red_Cards}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerInfo;
