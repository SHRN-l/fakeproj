// routes/clubs.js
const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/club-info', (req, res) => {
    const sql = `
        SELECT Club_ID, Club_Name, City, Stadium_ID, President_ID, 
               Number_of_Club_Titles, Number_of_Relegations, Wins, Losses,
               Home_Wins, Home_Losses, Away_Wins, Away_Losses 
        FROM Club
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

router.post('/add-club-info', (req, res) => {
    const {Club_Name, City,Stadium_Id,President_ID, Number_of_Club_Titles, Number_of_Relegations, Wins, Losses, Home_Wins, Home_Losses, Away_Wins, Away_Losses } = req.body;

    const sql = `
        INSERT INTO CLUB (Club_Name, City,Stadium_Id,President_ID, Number_of_Club_Titles, Number_of_Relegations, Wins, Losses, Home_Wins, Home_Losses, Away_Wins, Away_Losses)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ? ,? ,?)
    `;

    db.query(sql, [Club_Name, City,Stadium_Id,President_ID, Number_of_Club_Titles, Number_of_Relegations, Wins, Losses, Home_Wins, Home_Losses, Away_Wins, Away_Losses], (err, result) => {
        if (err) {
            console.error('Failed to insert club data:', err);
            res.status(500).json({ error: 'Failed to insert club data' });
        } else {
            res.status(201).json({ message: 'Club data inserted successfully' });
        }
    });
});

router.delete('/delete-club-info', (req, res) => {
    const {Club_ID}=req.body;
    const sql = `
        DELETE FROM CLUB WHERE Club_ID = ?
    `;

    db.query(sql, [Club_ID], (error, results) => {

        // If credentials are correct
        if (error) {
            console.error('Failed to delete club data:', err);
            res.status(500).json({ error: 'Failed to delete club data' });
        } else {
            res.status(201).json({ message: 'Club data deleted successfully' });
        }
    });
});



module.exports = router;
