const express = require('express');
const User = require('../models/User');
const ensureAuthenticated = require('../Middlewares/Auth');

const router = express.Router();

// Create teacher
router.post('/create-teacher', ensureAuthenticated, async (req, res) => {
  const { name, class: teacherClass, subject } = req.body;
  try {
    const id = 'T' + Date.now(); // Generate unique teacher ID
    const user = new User({
      id,
      password: '12345', // temp password
      role: 'teacher',
      name,
      class: teacherClass,
      subject,
      tempPassword: true,
    });
    await user.save();
    res.status(201).json({ message: 'Teacher created successfully', id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reset password for any user
router.post('/reset-password/:id', ensureAuthenticated, async (req, res) => {
  try {
    const user = await User.findOne({ id: req.params.id });
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.password = '12345';
    user.tempPassword = true;
    await user.save();
    res.json({ message: 'Password reset successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all users
router.get('/users', ensureAuthenticated, async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Enroll student in class
router.post('/enroll-student', ensureAuthenticated, async (req, res) => {
  const { studentId, class: studentClass } = req.body;
  try {
    const student = await User.findOne({ id: studentId, role: 'student' });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    student.enrolledClass = studentClass;
    await student.save();
    res.json({ message: 'Student enrolled successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
