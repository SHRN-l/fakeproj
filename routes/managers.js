// routes/clubs.js
const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/manager-info', (req, res) => {
    const sql = `
        SELECT Manager_ID, Manager_Name, DOB, Nationality, Club_ID, 
               Playstyle, Matches_Won, Matches_Lost, Home_Wins,
               Home_Losses, Away_Wins, Away_Losses
        FROM MANAGER
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

router.post('/add-manager-info', (req, res) => {
    const { Manager_Name, DOB, Nationality, Club_ID,Playstyle, Matches_Won, Matches_Lost, Home_Wins, Home_Losses, Away_Wins, Away_Losses } = req.body;

    const sql = `
        INSERT INTO MANAGER (Manager_Name, DOB,Nationality, Club_ID,Playstyle, Matches_Won, Matches_Lost, Home_Wins, Home_Losses, Away_Wins, Away_Losses)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [Manager_Name, DOB,Nationality, Club_ID,Playstyle, Matches_Won, Matches_Lost, Home_Wins, Home_Losses, Away_Wins, Away_Losses], (err, result) => {
        if (err) {
            console.error('Failed to insert manager data:', err);
            res.status(500).json({ error: 'Failed to insert manager data' });
        } else {
            res.status(201).json({ message: 'Manager data inserted successfully' });
        }
    });
});

router.delete('/delete-manager-info', (req, res) => {
    const {Manager_ID}=req.body;
    const sql = `
        DELETE FROM MANAGER WHERE Manager_ID = ?
    `;

    db.query(sql, [Manager_ID], (error, results) => {

        // If credentials are correct
        if (error) {
            console.error('Failed to delete manager data:', err);
            res.status(500).json({ error: 'Failed to delete manager data' });
        } else {
            res.status(201).json({ message: 'Manager data deleted successfully' });
        }
    });
});


module.exports = router;
