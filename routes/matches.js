// routes/clubs.js
const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/match-schedules', (req, res) => {
    const sql = `
        SELECT Fixture_ID, Home_Team_ID, Away_Team_ID, Stadium_ID, Referee_ID, 
               Fixture_Date, Fixture_Time, Attendance, Home_Score, Away_Score
        FROM FIXTURE
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

router.post('/add-match-schedules', (req, res) => {
    const {Home_Team_ID, Away_Team_ID, Stadium_ID, Referee_ID, Fixture_Date, Fixture_Time, Attendance, Home_Score, Away_Score } = req.body;

    const sql = `
        INSERT INTO fixture (Home_Team_ID, Away_Team_ID, Stadium_ID, Referee_ID, Fixture_Date, Fixture_Time, Attendance, Home_Score, Away_Score)
        VALUES (?, ?, ?, ?, ?, ?, ?, ? ,?)
    `;

    db.query(sql, [Home_Team_ID, Away_Team_ID, Stadium_ID, Referee_ID, Fixture_Date, Fixture_Time, Attendance, Home_Score, Away_Score], (err, result) => {
        if (err) {
            console.error('Failed to insert match data:', err);
            res.status(500).json({ error: 'Failed to insert match data' });
        } else {
            res.status(201).json({ message: 'Match data inserted successfully' });
        }
    });
});

router.put('/update-match-schedules', (req, res) => {
    const { Home_Score, Away_Score, Fixture_ID } = req.body;
    const sql = `
        UPDATE fixture SET Home_Score = ?, Away_Score = ? WHERE Fixture_ID = ?
    `;

    db.query(sql, [Home_Score, Away_Score, Fixture_ID], (error, results) => {
        if (error) {
            console.error('Failed to update match data:', error);
            res.status(500).json({ error: 'Failed to update match data' });
        } else {
            res.status(200).json({ message: 'Match data updated successfully' });
        }
    });
});

module.exports = router;
