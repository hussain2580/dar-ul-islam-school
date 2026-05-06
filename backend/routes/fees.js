const express = require('express');
const Fee = require('../models/Fee');
const User = require('../models/User');

const router = express.Router();

// Generate monthly vouchers (auto)
router.post('/generate', async (req, res) => {
  try {
    const students = await User.find({ role: 'student' });
    const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
    for (const student of students) {
      const existing = await Fee.findOne({ studentId: student._id, month: currentMonth });
      if (!existing) {
        const fee = new Fee({ studentId: student._id, month: currentMonth, amount: 1000 }); // example amount
        await fee.save();
      }
    }
    res.json({ msg: 'Vouchers generated' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get all fees for principal view
router.get('/student/all', async (req, res) => {
  try {
    const fees = await Fee.find().populate('studentId', 'name');
    res.json(fees);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Get fees for a student
router.get('/student/:id', async (req, res) => {
  try {
    const fees = await Fee.find({ studentId: req.params.id }).populate('studentId', 'name');
    res.json(fees);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Approve fee payment
router.put('/approve/:id', async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id);
    fee.status = 'paid';
    fee.approvedBy = req.body.principalId; // from auth
    fee.approvedAt = new Date();
    await fee.save();
    res.json(fee);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// Upload payment proof (image)
router.post('/upload/:id', async (req, res) => {
  // Use multer for file upload
  // For now, assume file path
  const fee = await Fee.findById(req.params.id);
  fee.paymentProof = req.body.imageUrl;
  fee.status = 'pending';
  await fee.save();
  res.json(fee);
});

module.exports = router;