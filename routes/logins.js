const express = require('express');
const db = require('../db/connection');
const router = express.Router();

router.post('/login', (req, res) => {
    const { username, password, role } = req.body;

    const query = `SELECT * FROM login WHERE username = ? AND password = ? AND role = ?`;
    db.query(query, [username, password, role], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });

        // If credentials are correct
        if (results.length > 0) {
            res.json({ success: true, role: role });
        } else {
            res.json({ success: false });
        }
    });
});

module.exports = router;