const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { generateOTP, sendOTPEmail } = require('../utils');

const router = express.Router();

router.post('/signup', async (req, res) => {
  const { email, password, fullName, role } = req.body;

  if (!email || !password || !fullName || !role) {
    return res.status(400).json({ success: false, message: 'Missing fields' });
  }

  if (!['admin', 'student'].includes(role)) {
    return res.status(400).json({ success: false, message: 'Invalid role' });
  }

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  const collegeRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.edu\.in$/;

  const emailLower = email.toLowerCase();
  if (!gmailRegex.test(emailLower) && !collegeRegex.test(emailLower)) {
    return res.status(400).json({ success: false, message: 'Email must be @gmail.com or @<college>.edu.in' });
  }

  if (await User.findOne({ email })) {
    return res.status(400).json({ success: false, message: 'User already exists' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const otp = generateOTP();
  const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

  const user = await User.create({
    email,
    password: hashedPassword,
    fullName,
    role,
    otp,
    otpExpiresAt
  });

  await sendOTPEmail(email, otp);

  res.status(201).json({
    success: true,
    message: 'Signup successful. OTP sent to email.',
    role: user.role
  });
});

router.post('/verify-email', async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });

  if (!user || user.emailVerified) return res.status(400).json({ success: false, message: 'Invalid request' });
  if (user.otp !== otp || user.otpExpiresAt < new Date()) return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });

  user.emailVerified = true;
  user.otp = undefined;
  user.otpExpiresAt = undefined;
  await user.save();

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ success: true, message: 'Email verified', token });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(400).json({ success: false, message: 'Invalid credentials' });
  if (!user.emailVerified) return res.status(403).json({ success: false, message: 'Email not verified' });
  
  const token = jwt.sign(
  { userId: user._id, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
  );
  res.json({ success: true, message: 'Login successful', token });
});

module.exports = router;