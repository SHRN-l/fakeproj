import React, { useEffect, useState } from 'react';
import './RefereeInfo.css'; // For custom styling

const RefereeInfo = () => {
  const [referees, setReferees] = useState([]);
  const [selectedReferee, setSelectedReferee] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/referees')
      .then((response) => response.json())
      .then((data) => setReferees(data))
      .catch((error) => console.error('Error fetching referee data:', error));
  }, []);

  const openModal = (referee) => {
    setSelectedReferee(referee);
  };

  const closeModal = () => {
    setSelectedReferee(null);
  };

  const getRefereeImage = (refereeId) => {
    try {
      return require(`./img/refree/${refereeId}.jpeg`);
    } catch (error) {
      console.error(`Image not found for Referee ID: ${refereeId}`);
      
    }
  };

  return (
    <div>
      <h1>Referees</h1>
      <div className="referee-cards">
        {referees.map((referee) => (
          <div
            key={referee.Referee_ID}
            className="referee-card"
            onClick={() => openModal(referee)}
          >
            <img
              src={getRefereeImage(referee.Referee_ID)}
              alt={referee.Referee_Name}
              className="referee-image"
            />
            <h3>{referee.Referee_Name}</h3>
            <p>Referee ID: {referee.Referee_ID}</p>
          </div>
        ))}
      </div>

      {selectedReferee && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedReferee.Referee_Name} - Details</h2>
            <p><strong>Referee ID:</strong> {selectedReferee.Referee_ID}</p>
            <p><strong>Date of Birth:</strong> {selectedReferee.DOB}</p>
            <p><strong>Appearances:</strong> {selectedReferee.Appearances}</p>
            <p><strong>Yellow Cards:</strong> {selectedReferee.Yellow_Cards}</p>
            <p><strong>Red Cards:</strong> {selectedReferee.Red_Cards}</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RefereeInfo;
