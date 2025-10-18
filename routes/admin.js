const express = require('express');
const { auth, admin } = require('../middleware');
const { Event, Club, Exam } = require('../models');

const router = express.Router();

// Event Routes
router.post('/events', auth, admin, async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, event });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/events/:id', auth, admin, async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEvent) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, event: updatedEvent });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/events/:id', auth, admin, async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);
    if (!deletedEvent) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, message: 'Event deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Club Routes
router.post('/clubs', auth, admin, async (req, res) => {
  try {
    const club = await Club.create(req.body);
    res.status(201).json({ success: true, club });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/clubs/:id', auth, admin, async (req, res) => {
  try {
    const updatedClub = await Club.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedClub) return res.status(404).json({ success: false, message: 'Club not found' });
    res.json({ success: true, club: updatedClub });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/clubs/:id', auth, admin, async (req, res) => {
  try {
    const deletedClub = await Club.findByIdAndDelete(req.params.id);
    if (!deletedClub) return res.status(404).json({ success: false, message: 'Club not found' });
    res.json({ success: true, message: 'Club deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Optionally, GET all clubs (if needed)
router.get('/clubs', async (req, res) => {
  try {
    const clubs = await Club.find(); // Fetch all clubs
    res.json({ success: true, clubs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/exams', auth, admin, async (req, res) => {
  const exam = await Exam.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, exam });
});

module.exports = router;