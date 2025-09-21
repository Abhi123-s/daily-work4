const express = require('express');
const requireAuth = require('../middleware/authmiddleware');
const router = express.Router();

// Notes page - requires authentication
router.get('/', requireAuth, (req, res) => {
  res.render('notes', { user: req.session.user });
});

module.exports = router;