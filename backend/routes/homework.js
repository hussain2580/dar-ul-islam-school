const express = require('express');
const Homework = require('../models/Homework');

const router = express.Router();

// Assign homework
router.post('/', async (req, res) => {
  const { teacherId, class: cls, subject, description, dueDate } = req.body;
  try {
    const homework = new Homework({ teacherId, class: cls, subject, description, dueDate });
    await homework.save();
    res.json(homework);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get homework for class
router.get('/class/:class', async (req, res) => {
  try {
    const homework = await Homework.find({ class: req.params.class });
    res.json(homework);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;