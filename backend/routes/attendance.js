const express = require('express');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

const router = express.Router();

function createDayRange(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

// Mark attendance
router.post('/', async (req, res) => {
  const { studentId, date, status, teacherId, studentClass } = req.body;
  try {
    const attendance = new Attendance({ studentId, studentClass, date, status, markedBy: teacherId });
    await attendance.save();
    if (status === 'absent') {
      // TODO: Send notification to parent
    }
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get attendance for student
router.get('/student/:id', async (req, res) => {
  try {
    const query = { studentId: req.params.id };
    if (req.query.date) {
      const { start, end } = createDayRange(req.query.date);
      query.date = { $gte: start, $lte: end };
    }
    const attendance = await Attendance.find(query);
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get attendance for class on a date
router.get('/class/:className/date/:date', async (req, res) => {
  try {
    const { start, end } = createDayRange(req.params.date);
    const attendance = await Attendance.find({
      studentClass: req.params.className,
      date: { $gte: start, $lte: end }
    }).populate('studentId', 'name email class');
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;