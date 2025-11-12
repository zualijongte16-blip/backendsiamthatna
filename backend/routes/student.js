const express = require('express');
const User = require('../models/User');
const ensureAuthenticated = require('../Middlewares/Auth');

const router = express.Router();

// Get student's profile
router.get('/profile', ensureAuthenticated, async (req, res) => {
  res.json({
    id: req.user.id,
    name: req.user.name,
    email: req.user.email,
    enrolledClass: req.user.enrolledClass,
  });
});

// Get subjects for student's class
router.get('/subjects', ensureAuthenticated, async (req, res) => {
  try {
    const subjects = await User.find({ role: 'teacher', class: req.user.enrolledClass }, 'subject name');
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get teachers for student's class
router.get('/teachers', ensureAuthenticated, async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher', class: req.user.enrolledClass }, '-password');
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;