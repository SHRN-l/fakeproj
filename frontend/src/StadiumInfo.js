import React, { useEffect, useState } from 'react';
import './StadiumInfo.css'; // For custom styling

const StadiumInfo = () => {
  const [stadiums, setStadiums] = useState([]);
  const [selectedStadium, setSelectedStadium] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/stadium-info')
      .then((response) => response.json())
      .then((data) => setStadiums(data))
      .catch((error) => console.error('Error fetching stadium data:', error));
  }, []);

  const openModal = (stadium) => {
    setSelectedStadium(stadium);
  };

  const closeModal = () => {
    setSelectedStadium(null);
  };

  const getStadiumImage = (stadiumId) => {
    try {
      return require(`./img/stadium-info/${stadiumId}.jpeg`);
    } catch (error) {
      console.error(`Image not found for Stadium ID: ${stadiumId}`);
    }
  };

  return (
    <div className="stadium-container">
      <h1>Stadium Information</h1>
      <div className="stadium-cards">
        {stadiums.map((stadium) => (
          <div
            key={stadium.Stadium_ID}
            className="stadium-card"
            onClick={() => openModal(stadium)}
          >
            <img
              src={getStadiumImage(stadium.Stadium_ID)}
              alt={stadium.Stadium_Name}
              className="stadium-image"
            />
            <h3>{stadium.Stadium_Name}</h3>
            <p>City: {stadium.City}</p>
          </div>
        ))}
      </div>

      {selectedStadium && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedStadium.Stadium_Name} - Details</h2>
            <p><strong>Stadium ID:</strong> {selectedStadium.Stadium_ID}</p>
            <p><strong>Club ID:</strong> {selectedStadium.Club_ID}</p>
            <p><strong>City:</strong> {selectedStadium.City}</p>
            <p><strong>Capacity:</strong> {selectedStadium.Capacity}</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StadiumInfo;
