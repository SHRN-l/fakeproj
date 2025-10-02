// index.js
const express = require('express');
const cors = require('cors');
const clubRoutes = require('./routes/clubs');
const playerRoutes = require('./routes/players')
const managerRoutes = require('./routes/managers')
const stadiumRoutes = require('./routes/stadiums')
const refereeRoutes = require('./routes/referees')
const matchesRoutes = require('./routes/matches')
const pointsRoutes = require('./routes/points_table')
const loginRoutes = require('./routes/logins')


const app = express();
app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true })); // Parses URL-encoded data

// Use club routes
app.use('/api', clubRoutes);
app.use('/api', playerRoutes);
app.use('/api', managerRoutes);
app.use('/api', stadiumRoutes);
app.use('/api', refereeRoutes);
app.use('/api', matchesRoutes);
app.use('/api', pointsRoutes);
app.use('/api', loginRoutes);


app.listen(5000, () => {
    console.log('Server running on port 5000');
});
