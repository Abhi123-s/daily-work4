const express = require('express');
const User = require('../models/user');
const router = express.Router();

// Signup page
router.get('/signup', (req, res) => {
  res.render('signup', { error: null });
});

// Signup processing
router.post('/signup', async (req, res) => {
  const { email, password, confirmPassword } = req.body;
  
  // Check if passwords match
  if (password !== confirmPassword) {
    return res.render('signup', { error: 'Passwords do not match' });
  }
  
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('signup', { error: 'Email already exists' });
    }
    
    // Create new user
    const user = new User({ email, password });
    await user.save();
    
    res.redirect('/login');
  } catch (error) {
    res.render('signup', { error: 'An error occurred during signup' });
  }
});

// Login page
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Login processing
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.render('login', { error: 'Invalid email or password' });
    }
    
    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.render('login', { error: 'Invalid email or password' });
    }
    
    // Store user in session
    req.session.user = { email: user.email };
    res.redirect('/note');
  } catch (error) {
    res.render('login', { error: 'An error occurred during login' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.redirect('/note');
    }
    res.clearCookie('connect.sid');
    res.redirect('/login');
  });
});

module.exports = router;