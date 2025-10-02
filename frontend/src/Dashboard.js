import React from 'react';
import './css/Dashboard.css';
import ImageSlideshow from './ImageSlideshow';

// Import all images explicitly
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

const Dashboard = () => {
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

  return (
    <div className="dashboard">
      <h2>Sports Dashboard</h2>
      <div className="dashboard-images">
        {pages.map((page) => (
          <div key={page.name} className="dashboard-item">
            <h3>{page.name}</h3>
            <ImageSlideshow images={page.images} link={page.link} interval={4000} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
