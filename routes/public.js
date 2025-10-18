const express = require('express');
const { Event, Club, Exam } = require('../models');

const router = express.Router();

router.get('/events', async (req, res) => {
  const events = await Event.find();
  res.json({ success: true, events });
});

router.get('/clubs', async (req, res) => {
  const clubs = await Club.find();
  res.json({ success: true, clubs });
});

router.get('/exams', async (req, res) => {
  const exams = await Exam.find();
  res.json({ success: true, exams });
});

module.exports = router;