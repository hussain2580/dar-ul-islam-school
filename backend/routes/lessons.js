const express = require('express');
const Lesson = require('../models/Lesson');

const router = express.Router();

function createDayRange(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

router.post('/', async (req, res) => {
  const { teacherId, class: cls, title, notes, date } = req.body;
  try {
    const lesson = new Lesson({ teacherId, class: cls, title, notes, date });
    await lesson.save();
    res.json(lesson);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

router.get('/class/:className', async (req, res) => {
  try {
    const query = { class: req.params.className };
    if (req.query.date) {
      const { start, end } = createDayRange(req.query.date);
      query.date = { $gte: start, $lte: end };
    }
    const lessons = await Lesson.find(query).populate('teacherId', 'name subject');
    res.json(lessons);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;
