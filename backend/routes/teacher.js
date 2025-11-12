const express = require('express');
const User = require('../models/User');
const ensureAuthenticated = require('../Middlewares/Auth');

const router = express.Router();

// Get teacher's assigned class and subject
router.get('/profile', ensureAuthenticated, async (req, res) => {
  res.json({
    id: req.user.id,
    name: req.user.name,
    class: req.user.class,
    subject: req.user.subject,
  });
});

// Get students in teacher's class
router.get('/students', ensureAuthenticated, async (req, res) => {
  try {
    const students = await User.find({ role: 'student', enrolledClass: req.user.class }, '-password');
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get subjects for teacher's class (assuming subjects are based on class)
router.get('/subjects', ensureAuthenticated, async (req, res) => {
  try {
    const subjects = await User.find({ role: 'teacher', class: req.user.class }, 'subject name');
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
