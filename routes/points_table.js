const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.get('/function-one', (req, res) => {
    const query = 'SELECT calculate_total_assists() AS total_assists';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching total assists:', err);
            res.status(500).send('Error fetching total assists');
            return;
        }
        res.json(results[0]);
    });
});

// Endpoint for calculate_total_goals_scored
router.get('/function-two', (req, res) => {
    const query = 'SELECT calculate_total_goals_scored() AS total_goals';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching total goals scored:', err);
            res.status(500).send('Error fetching total goals scored');
            return;
        }
        res.json(results[0]);
    });
});

// Endpoint for calculate_total_matches_played
router.get('/function-three', (req, res) => {
    const query = 'SELECT calculate_total_matches_played() AS total_matches';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching total matches played:', err);
            res.status(500).send('Error fetching total matches played');
            return;
        }
        res.json(results[0]);
    });
});


router.get('/points-table', (req, res) => {
    db.query('CALL points_table;', (error, results) => {
        if (error) {
            console.error('Error executing procedure:', error);
            res.status(500).json({ error: 'Failed to retrieve points table' });
        } else {
            // Assuming results[0] contains the data from the procedure
            res.json(results[0]);
        }
    });
});



module.exports = router;