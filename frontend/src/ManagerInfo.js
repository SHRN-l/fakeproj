import React, { useEffect, useState } from 'react';
import './ManagerInfo.css'; // CSS for styling the manager cards and modal

const ManagerInfo = () => {
  const [managers, setManagers] = useState([]);
  const [selectedManager, setSelectedManager] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/manager-info') // Replace with your actual API endpoint
      .then((response) => response.json())
      .then((data) => setManagers(data))
      .catch((error) => console.error('Error fetching manager data:', error));
  }, []);

  const openModal = (manager) => {
    setSelectedManager(manager);
  };

  const closeModal = () => {
    setSelectedManager(null);
  };

  const getManagerImage = (managerId) => {
    try {
      return require(`./img/manager-info/${managerId}.jpeg`);
    } catch (error) {
      console.error(`Image not found for Manager ID: ${managerId}`);
    }
  };

  return (
    <div className="manager-container">
      <h1>Manager Information</h1>
      <div className="manager-cards">
        {managers.map((manager) => (
          <div
            key={manager.Manager_ID}
            className="manager-card"
            onClick={() => openModal(manager)}
          >
            <img
              src={getManagerImage(manager.Manager_ID)}
              alt={manager.Manager_Name}
              className="manager-image"
            />
            <h3>{manager.Manager_Name}</h3>
            <p>Manager ID: {manager.Manager_ID}</p>
            <p>Nationality: {manager.Nationality}</p>
          </div>
        ))}
      </div>

      {selectedManager && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedManager.Manager_Name} - Details</h2>
            <p><strong>Manager ID:</strong> {selectedManager.Manager_ID}</p>
            <p><strong>Date of Birth:</strong> {selectedManager.DOB}</p>
            <p><strong>Nationality:</strong> {selectedManager.Nationality}</p>
            <p><strong>Club ID:</strong> {selectedManager.Club_ID}</p>
            <p><strong>Playstyle:</strong> {selectedManager.Playstyle}</p>
            <p><strong>Matches Won:</strong> {selectedManager.Matches_Won}</p>
            <p><strong>Matches Lost:</strong> {selectedManager.Matches_Lost}</p>
            <p><strong>Home Wins:</strong> {selectedManager.Home_Wins}</p>
            <p><strong>Home Losses:</strong> {selectedManager.Home_Losses}</p>
            <p><strong>Away Wins:</strong> {selectedManager.Away_Wins}</p>
            <p><strong>Away Losses:</strong> {selectedManager.Away_Losses}</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagerInfo;
