
import React, { useState } from 'react';
import './css/AdminDashboard.css';
import ImageSlideshow from './ImageSlideshow';
import Modal from './Modal';

import player1 from './img/player-info/player1.jpeg';
import player2 from './img/player-info/player2.jpg';
import player3 from './img/player-info/player3.jpg';

import match1 from './img/match-schedules/match1.jpeg';
import match2 from './img/match-schedules/match2.jpg';
import match3 from './img/match-schedules/match3.jpg';

import club1 from './img/club-info/club.jpeg';
import club2 from './img/club-info/club2.jpg';
import club3 from './img/club-info/club3.jpg';

import referee1 from './img/refree/refree.jpeg';
import referee2 from './img/refree/refree2.jpg';
import referee3 from './img/refree/refree3.jpg';

import manager1 from './img/manager-info/manager.jpeg';
import manager2 from './img/manager-info/manager2.jpg';
import manager3 from './img/manager-info/manager3.jpg';

import stadium1 from './img/stadium-info/stadium.jpeg';
import stadium2 from './img/stadium-info/stadium2.jpg';
import stadium3 from './img/stadium-info/stadium3.jpg';

const AdminDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalFields, setModalFields] = useState([]);
  const [modalMode, setModalMode] = useState('add'); // 'add', 'delete', or 'update'

  const pages = [
    {
      name: 'Player Info',
      link: '/player-info',
      images: [player1, player2, player3],
    },
    {
      name: 'Match Schedules',
      link: '/match-schedules',
      images: [match1, match2, match3],
    },
    {
      name: 'Club Info',
      link: '/club-info',
      images: [club1, club2, club3],
    },
    {
      name: 'Referee',
      link: '/referees',
      images: [referee1, referee2, referee3],
    },
    {
      name: 'Manager Info',
      link: '/manager-info',
      images: [manager1, manager2, manager3],
    },
    {
      name: 'Stadium Info',
      link: '/stadium-info',
      images: [stadium1, stadium2, stadium3],
    },
  ];

  const formFields = {
    'Player Info': [
      { name: 'Player_Name', label: 'Player Name', placeholder: 'Enter Player Name' },
      { name: 'DOB', label: 'DOB', placeholder: 'Enter DOB', type: 'date' },
      { name: 'Nationality', label: 'Nationality', placeholder: 'Enter Nationality' },
      { name: 'National_Team', label: 'National Team', placeholder: 'Enter National Team' },
      { name: 'Jersey_Number', label: 'Jersey Number', placeholder: 'Enter Jersey Number' },
      { name: 'Club_ID', label: 'Club ID', placeholder: 'Enter Club ID' },
      { name: 'Position', label: 'Position', placeholder: 'Enter Position' },
      { name: 'Strong_Foot', label: 'Strong Foot', placeholder: 'Enter Strong Foot' },
      { name: 'Matches_Played', label: 'Matches Played', placeholder: 'Enter Matches Played' },
      { name: 'Minutes_Played', label: 'Minutes Played', placeholder: 'Enter Minutes Played' },
      { name: 'Goals', label: 'Goals', placeholder: 'Enter Goals' },
      { name: 'Assists', label: 'Assists', placeholder: 'Enter Assists' },
      { name: 'Yellow_Cards', label: 'Yellow Cards', placeholder: 'Enter Yellow Cards' },
      { name: 'Red_Cards', label: 'Red Cards', placeholder: 'Enter Red Cards' },
    ],
    'Match Schedules': [
      { name: 'Home_Team_ID', label: 'Home Team ID', placeholder: 'Enter Home Team ID' },
      { name: 'Away_Team_ID', label: 'Away Team ID', placeholder: 'Enter Away Team ID' },
      { name: 'Stadium_ID', label: 'Stadium ID', placeholder: 'Enter Stadium ID' },
      { name: 'Referee_ID', label: 'Referee ID', placeholder: 'Enter Referee ID' },
      { name: 'Fixture_Date', label: 'Date', placeholder: 'Select Date', type: 'date' },
      { name: 'Fixture_Time', label: 'Time', placeholder: 'Enter Time' },
      { name: 'Attendance', label: 'Attendance', placeholder: 'Enter Attendance' },
      { name: 'Home_Score', label: 'Home Score', placeholder: 'Enter Home_Score' },
      { name: 'Away_Score', label: 'Away Score', placeholder: 'Enter Away_Score' }
    ],
    'Club Info': [
      { name: 'Club_Name', label: 'Club Name', placeholder: 'Enter Club Name' },
      { name: 'City', label: 'City', placeholder: 'Enter City' },
      { name: 'Stadium_Id', label: 'Stadium Id', placeholder: 'Enter Stadium Id' },
      { name: 'President_ID', label: 'President ID', placeholder: 'Enter President ID' },
      { name: 'Number_of_Club_Titles', label: 'Number of Club Titles', placeholder: 'Enter Number of Club Titles' },
      { name: 'Number_of_Relegations', label: 'Number of Relegations', placeholder: 'Enter Number of Relegations' },
      { name: 'Wins', label: 'Wins', placeholder: 'Enter Wins' },
      { name: 'Losses', label: 'Losses', placeholder: 'Enter Losses' },
      { name: 'Home_Wins', label: 'Home Wins', placeholder: 'Enter Home Wins' },
      { name: 'Home_Losses', label: 'Home Losses', placeholder: 'Enter Home Losses' },
      { name: 'Away_Wins', label: 'Away Wins', placeholder: 'Enter Away Wins' },
      { name: 'Away_Losses', label: 'Away Losses', placeholder: 'Enter Away Losses' },
    ],
    'Referee': [
      { name: 'Referee_Name', label: 'Referee Name', placeholder: 'Enter Referee Name' },
      { name: 'DOB', label: 'DOB', placeholder: 'Enter DOB', type: 'date' },
      { name: 'Appearances', label: 'Appearances', placeholder: 'Enter Appearances' },
      { name: 'Yellow_Cards', label: 'Yellow Cards', placeholder: 'Enter Yellow Cards' },
      { name: 'Red_Cards', label: 'Red Cards', placeholder: 'Enter Red Cards' },
    ],
    'Stadium Info': [
      { name: 'Stadium_Name', label: 'Stadium Name', placeholder: 'Enter Stadium Name' },
      { name: 'Club_ID', label: 'Club ID', placeholder: 'Enter Club ID' },
      { name: 'City', label: 'City', placeholder: 'Enter City' },
      { name: 'Capacity', label: 'Capacity', placeholder: 'Enter Capacity' },
    ],
    'Manager Info': [
      { name: 'Manager_Name', label: 'Manager Name', placeholder: 'Enter Manager Name' },
      { name: 'DOB', label: 'DOB', placeholder: 'Enter DOB', type: 'date' },
      { name: 'Nationality', label: 'Nationality', placeholder: 'Enter Nationality' },
      { name: 'Club_ID', label: 'Club ID', placeholder: 'Enter Club ID' },
      { name: 'Playstyle', label: 'Playstyle', placeholder: 'Enter Playstyle' },
      { name: 'Matches_Won', label: 'Matches Won', placeholder: 'Enter Matches Won' },
      { name: 'Matches_Lost', label: 'Matches Lost', placeholder: 'Enter Matches Lost' },
      { name: 'Home_Wins', label: 'Home Wins', placeholder: 'Enter Home Wins' },
      { name: 'Home_Losses', label: 'Home Losses', placeholder: 'Enter Home Losses' },
      { name: 'Away_Wins', label: 'Away Wins', placeholder: 'Enter Away Wins' },
      { name: 'Away_Losses', label: 'Away Losses', placeholder: 'Enter Away Losses' },
    ],
  };

  const idFields = {
    'Player Info': { name: 'Player_ID', label: 'Player ID', placeholder: 'Enter Player ID' },
    'Club Info': { name: 'Club_ID', label: 'Club ID', placeholder: 'Enter Club ID' },
    'Referee': { name: 'Referee_ID', label: 'Referee ID', placeholder: 'Enter Referee ID' },
    'Manager Info': { name: 'Manager_ID', label: 'Manager ID', placeholder: 'Enter Manager ID' },
    'Stadium Info': { name: 'Stadium_ID', label: 'Stadium ID', placeholder: 'Enter Stadium ID' },
    'Match Schedules': { name: 'Fixture_ID', label: 'Fixture ID', placeholder: 'Enter Fixture ID' }
  };
  const ipFields = {
    'Player Info': [
      { name: 'Player_ID', label: 'Player ID', placeholder: 'Enter Player ID' },    
      { name: 'Goals', label: 'Goals', placeholder: 'Enter Goals' },
      { name: 'Assists', label: 'Assists', placeholder: 'Enter Assists' }
      
    ],
    'Match Schedules': [
      { name: 'Fixture_ID', label: 'Fixture ID', placeholder: 'Enter Fixture ID' },
      { name: 'Home_Score', label: 'Home Score', placeholder: 'Enter Home_Score' },
      { name: 'Away_Score', label: 'Away Score', placeholder: 'Enter Away_Score' }
    ],
    'Club Info': [
      { name: 'Club_ID', label: 'Club ID', placeholder: 'Enter Club ID' },
      { name: 'Wins', label: 'Wins', placeholder: 'Enter Wins' },
      { name: 'Losses', label: 'Losses', placeholder: 'Enter Losses' },
      { name: 'Home_Wins', label: 'Home Wins', placeholder: 'Enter Home Wins' },
      { name: 'Home_Losses', label: 'Home Losses', placeholder: 'Enter Home Losses' },
      { name: 'Away_Wins', label: 'Away Wins', placeholder: 'Enter Away Wins' },
      { name: 'Away_Losses', label: 'Away Losses', placeholder: 'Enter Away Losses' }
    ],
    'Referee': [
      { name: 'Referee_ID', label: 'Referee ID', placeholder: 'Enter Referee ID' },
      { name: 'Yellow_Cards', label: 'Yellow Cards', placeholder: 'Enter Yellow Cards' },
      { name: 'Red_Cards', label: 'Red Cards', placeholder: 'Enter Red Cards' }
    ],
    'Stadium Info': [
      { name: 'Stadium_ID', label: 'Stadium ID', placeholder: 'Enter Stadium ID' },
      { name: 'Capacity', label: 'Capacity', placeholder: 'Enter Capacity' }
    ],
    'Manager Info': [
      { name: 'Manager_ID', label: 'Manager ID', placeholder: 'Enter Manager ID' },
      { name: 'Matches_Won', label: 'Matches Won', placeholder: 'Enter Matches Won' },
      { name: 'Matches_Lost', label: 'Matches Lost', placeholder: 'Enter Matches Lost' },
      { name: 'Home_Wins', label: 'Home Wins', placeholder: 'Enter Home Wins' },
      { name: 'Home_Losses', label: 'Home Losses', placeholder: 'Enter Home Losses' },
      { name: 'Away_Wins', label: 'Away Wins', placeholder: 'Enter Away Wins' },
      { name: 'Away_Losses', label: 'Away Losses', placeholder: 'Enter Away Losses' }
    ],
  };
  const handleAddClick = (pageName) => {
    setModalTitle(`Add item to ${pageName}`);
    setModalFields(formFields[pageName]);
    setModalMode('add');
    setShowModal(true);
  };

  const handleUpdateClick = (pageName) => {
    setModalTitle(`Update item from ${pageName}`);
    const updateFields = ipFields[pageName];
    setModalFields(updateFields);
    setModalMode('update');
    setShowModal(true);
  };

  const handleDeleteClick = (pageName) => {
    setModalTitle(`Delete item from ${pageName}`);
    setModalFields([idFields[pageName]]);
    setModalMode('delete');
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmitModal = (formData, pageName) => {
    const apiUrlMap = {
      'Player Info': {
        add: 'http://localhost:5000/api/add-player-info',
        delete: 'http://localhost:5000/api/delete-player-info',
        update: 'http://localhost:5000/api/update-player-info'
      },
      'Match Schedules': {
        add: 'http://localhost:5000/api/add-match-schedules',
        delete: 'http://localhost:5000/api/delete-match-schedules',
        update: 'http://localhost:5000/api/update-match-schedules'
      },
      'Club Info': {
        add: 'http://localhost:5000/api/add-club-info',
        delete: 'http://localhost:5000/api/delete-club-info',
        update: 'http://localhost:5000/api/update-club-info'
      },
      'Referee': {
        add: 'http://localhost:5000/api/add-referees',
        delete: 'http://localhost:5000/api/delete-referee-info',
        update: 'http://localhost:5000/api/update-referee-info'
      },
      'Manager Info': {
        add: 'http://localhost:5000/api/add-manager-info',
        delete: 'http://localhost:5000/api/delete-manager-info',
        update: 'http://localhost:5000/api/update-manager-info'
      },
      'Stadium Info': {
        add: 'http://localhost:5000/api/add-stadium-info',
        delete: 'http://localhost:5000/api/delete-stadium-info',
        update: 'http://localhost:5000/api/update-stadium-info'
      },
    };

    const endpoint = apiUrlMap[pageName][modalMode];
    const method = modalMode === 'delete' ? 'DELETE' : modalMode === 'update' ? 'PUT' : 'POST';

    fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then(response => response.json())
      .then(data => {
        if (data.error) {
          console.error('Error:', data.error);
          alert(`Failed to ${modalMode} data: ${data.error}`);
        } else {
          alert(`${pageName} data ${modalMode}d successfully`);
        }
        setShowModal(false);
      })
      .catch(error => {
        console.error('Error:', error);
        alert(`${modalMode.charAt(0).toUpperCase() + modalMode.slice(1)}ation error occurred`);
      });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const formData = {};
    modalFields.forEach(field => {
      formData[field.name] = e.target[field.name].value;
    });
    handleSubmitModal(formData, modalTitle.replace(`${modalMode === 'add' ? 'Add item to' : modalMode === 'update' ? 'Update item from' : 'Delete item from'} `, ''));
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Sports Dashboard</h2>
      <div className="admin-dashboard-images">
        {pages.map((page) => (
          <div key={page.name} className="admin-dashboard-item">
            <div className="admin-dashboard-item-header">
              <h3>
                {page.name}
                <button
                  onClick={() => handleAddClick(page.name)}
                  className="add-button"
                  style={{ marginLeft: '10px', fontSize: '16px', cursor: 'pointer' }}
                >
                  +
                </button>
                <button
                  onClick={() => handleDeleteClick(page.name)}
                  className="delete-button"
                  style={{ marginLeft: '10px', fontSize: '16px', cursor: 'pointer' }}
                >
                  -
                </button>
                <button
                  onClick={() => handleUpdateClick(page.name)}
                  className="update-button"
                  style={{ marginLeft: '10px', fontSize: '16px', cursor: 'pointer' }}
                >
                  ↻
                </button>
              </h3>
            </div>
            <ImageSlideshow images={page.images} link={page.link} interval={4000} />
          </div>
        ))}
      </div>

      <Modal
        show={showModal}
        onClose={handleCloseModal}
        title={modalTitle}
        fields={modalFields}
        onSubmit={handleFormSubmit}
        />
    </div>
  );
};

export default AdminDashboard;
