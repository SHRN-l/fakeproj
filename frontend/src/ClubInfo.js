import React, { useEffect, useState } from 'react';
import './ClubInfo.css';

const ClubInfo = () => {
  const [clubs, setClubs] = useState([]);
  const [selectedClub, setSelectedClub] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/club-info')
      .then((response) => response.json())
      .then((data) => setClubs(data))
      .catch((error) => console.error('Error fetching club data:', error));
  }, []);

  const handleCardClick = (club) => {
    setSelectedClub(club);
  };

  const handleCloseModal = () => {
    setSelectedClub(null);
  };

  const getClubImage = (clubId) => {
    try {
      return require(`./img/club-info/${clubId}.jpeg`);
    } catch (error) {
      console.error(`Image not found for Club ID: ${clubId}`);
    }
  };

  return (
    <div className="club-container">
      <h1>Club Information</h1>
      <div className="club-cards">
        {clubs.map((club) => (
          <div
            key={club.Club_ID}
            className="club-card"
            onClick={() => handleCardClick(club)}
          >
            <img
              src={getClubImage(club.Club_ID)}
              alt={club.Club_Name}
              className="club-image"
            />
            <h3>{club.Club_Name}</h3>
            <p className="p1">City: {club.City}</p>
            <p className="p1">Club ID: {club.Club_ID}</p>
          </div>
        ))}
      </div>

      {selectedClub && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={handleCloseModal}>&times;</span>
            <h2>{selectedClub.Club_Name}</h2>
            <p><strong>City:</strong> {selectedClub.City}</p>
            <p><strong>Number of Titles:</strong> {selectedClub.Number_of_Club_Titles}</p>
            <p><strong>Relegations:</strong> {selectedClub.Number_of_Relegations}</p>
            <p><strong>Total Wins:</strong> {selectedClub.Wins}</p>
            <p><strong>Total Losses:</strong> {selectedClub.Losses}</p>
            <p><strong>Home Wins:</strong> {selectedClub.Home_Wins}</p>
            <p><strong>Home Losses:</strong> {selectedClub.Home_Losses}</p>
            <p><strong>Away Wins:</strong> {selectedClub.Away_Wins}</p>
            <p><strong>Away Losses:</strong> {selectedClub.Away_Losses}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClubInfo;
