const express = require('express');
const session = require('express-session');
const mongoose = require('mongoose');
const path = require('path');
const expressLayouts = require('express-ejs-layouts'); // Add this line
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const notesRoutes = require('./routes/notes');

// Import database connection
const connectDB = require('./config/database');

const app = express();

// Connect to database
connectDB();

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout'); // Add this line
app.use(expressLayouts); // Add this line

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // Set to true if using HTTPS
}));

// Routes
app.use('/', authRoutes);
app.use('/note', notesRoutes);

// Home route
app.get('/', (req, res) => {
  if (req.session.user) {
    res.redirect('/note');
  } else {
    res.redirect('/login');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});