const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) return res.status(400).json({ message: 'Username already exists' });

    // const hashedPassword = await bcrypt.hash(password, 10);

   const newUser = new User({
  username,
  email,
  password, // ✅ FIXED
  role,
  name: '',
  mobile: '',
  profilePic: '',
});


    await newUser.save();

   const token = jwt.sign(
  { userId: newUser._id, username: newUser.username },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);


    res.json({ token, user: { username: newUser.username, email: newUser.email, role: newUser.role } });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
  { userId: user._id, username: user.username },
  process.env.JWT_SECRET,
  { expiresIn: '7d' }
);


    res.json({
      token,
      user: {
        username: user.username,
        email: user.email,
        name: user.name,
        mobile: user.mobile,
        profilePic: user.profilePic,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
