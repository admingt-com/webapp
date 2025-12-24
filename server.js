const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');  // Now correctly loads the function

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api/residents', require('./routes/residentRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));

// Connect to MongoDB
connectDB();  // This will now work perfectly

// Serve family report page
app.get('/family-report/:token', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/family-report.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});