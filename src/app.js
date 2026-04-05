const express = require('express');
const cors = require('cors');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth/users', userRoutes);
app.use('/api/records', recordRoutes);

// Static files for frontend
app.use(express.static(path.join(__dirname, '../public')));

// Catch-all to serve index.html for any other request
app.use((req, res) => {
  res.sendFile(path.resolve(__dirname, '../public/index.html'));
});

module.exports = app;
