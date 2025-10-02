// routes/players.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../db/connection');
const router = express.Router();


// GET route to retrieve player information
router.get('/player-info', (req, res) => {
    const sql = `
        SELECT Player_ID, Player_Name, DOB, Nationality, National_Team, 
               Club_ID, Jersey_Number, Position, Strong_Foot,
               Matches_Played, Minutes_Played, Goals, Assists, Yellow_Cards,
               Red_Cards 
        FROM PLAYER
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

// POST route to insert new player data
router.post('/add-player-info', (req, res) => {
    const {
        Player_Name, DOB, Nationality, National_Team,
        Jersey_Number,Club_ID, Position, Strong_Foot,
        Matches_Played, Minutes_Played, Goals, Assists, Yellow_Cards, Red_Cards
    } = req.body;

    const sql = `
        INSERT INTO PLAYER (Player_Name, DOB, Nationality, National_Team,
                            Jersey_Number,Club_ID, Position, Strong_Foot,
                            Matches_Played, Minutes_Played, Goals, Assists, Yellow_Cards, Red_Cards)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        Player_Name, DOB, Nationality, National_Team,
        Jersey_Number,Club_ID, Position, Strong_Foot,
        Matches_Played, Minutes_Played, Goals, Assists, Yellow_Cards, Red_Cards
    ], (err, result) => {
        if (err) {
            console.error('Failed to insert player data:', err);
            res.status(500).json({ error: 'Failed to insert player data' });
        } else {
            res.status(201).json({ message: 'Player data inserted successfully' });
        }
    });
});

router.delete('/delete-player-info', (req, res) => {
    const {Player_ID}=req.body;
    const sql = `
        DELETE FROM PLAYER WHERE Player_ID = ?
    `;

    db.query(sql, [Player_ID], (error, results) => {

        // If credentials are correct
        if (error) {
            console.error('Failed to delete player data:', err);
            res.status(500).json({ error: 'Failed to delete player data' });
        } else {
            res.status(201).json({ message: 'Player data deleted successfully' });
        }
    });
});

router.put('/update-player-info', (req, res) => {
    const { Player_ID ,Goals, Assists } = req.body;

    console.log('Updating player:', {  Goals, Assists,Player_ID, });
    const sql = `
        UPDATE player SET Goals = ?, Assists = ? WHERE Player_ID = ?
    `;

    db.query(sql, [Goals, Assists,Player_ID ], (error, results) => {
        if (error) {
            console.error('Failed to update player data:', error);
            res.status(500).json({ error: 'Failed to update player data' });
        } else {
            if (results.affectedRows > 0) {
                res.status(200).json({ message: 'Player data updated successfully' });
            }
            else {
                res.status(404).json({ error: 'No player found with the given ID' });
            }
            
        }
    });
});

module.exports = router;
