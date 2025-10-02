// routes/clubs.js
const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/referees', (req, res) => {
    const sql = `
        SELECT Referee_ID, Referee_Name, DOB, Appearances, Yellow_Cards, 
               Red_Cards
        FROM REFEREE
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

router.post('/add-referees', (req, res) => {
    const {Referee_Name, DOB, Appearances, Yellow_Cards, Red_Cards } = req.body;

    const sql = `
        INSERT INTO REFEREE (Referee_Name, DOB, Appearances, Yellow_Cards, Red_Cards)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [Referee_Name, DOB, Appearances, Yellow_Cards, Red_Cards], (err, result) => {
        if (err) {
            console.error('Failed to insert referee data:', err);
            res.status(500).json({ error: 'Failed to insert referee data' });
        } else {
            res.status(201).json({ message: 'Referee data inserted successfully' });
        }
    });
});

router.delete('/delete-referee-info', (req, res) => {
    const {Referee_ID}=req.body;
    const sql = `
        DELETE FROM REFEREE WHERE Referee_ID = ?
    `;

    db.query(sql, [Referee_ID], (error, results) => {

        // If credentials are correct
        if (error) {
            console.error('Failed to delete referee data:', err);
            res.status(500).json({ error: 'Failed to delete referee data' });
        } else {
            res.status(201).json({ message: 'Referee data deleted successfully' });
        }
    });
});


module.exports = router;
