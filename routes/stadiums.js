// routes/clubs.js
const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/stadium-info', (req, res) => {
    const sql = `
        SELECT Stadium_ID, Stadium_Name, Club_ID, City, Capacity
        FROM STADIUM
    `;
    db.query(sql, (err, results) => {
        if (err) {
            res.status(500).send(err);
        } else {
            res.json(results);
        }
    });
});

router.post('/add-stadium-info', (req, res) => {
    const {Stadium_Name, Club_ID, City, Capacity } = req.body;

    const sql = `
        INSERT INTO STADIUM (Stadium_Name, Club_ID, City, Capacity)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [Stadium_Name, Club_ID, City, Capacity], (err, result) => {
        if (err) {
            console.error('Failed to insert stadium data:', err);
            res.status(500).json({ error: 'Failed to insert stadium data' });
        } else {
            res.status(201).json({ message: 'Stadium data inserted successfully' });
        }
    });
});

router.delete('/delete-stadium-info', (req, res) => {
    const {Stadium_ID}=req.body;
    const sql = `
        DELETE FROM STADIUM WHERE STADIUM_ID = ?
    `;

    db.query(sql, [Stadium_ID], (error, results) => {

        // If credentials are correct
        if (error) {
            console.error('Failed to delete stadium data:', err);
            res.status(500).json({ error: 'Failed to delete stadium data' });
        } else {
            res.status(201).json({ message: 'Stadium data deleted successfully' });
        }
    });
});

module.exports = router;
