const express = require('express');
const User = require('../models/User');
const Review = require('../models/Review');
const Watchlist = require('../models/Watchlist');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /users/:id - Get user profile
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /users/:id - Update user profile
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.userId !== req.params.id && !req.user.isAdmin) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { username, email, profilePicture } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { username, email, profilePicture },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /users/:id/reviews - Get user's reviews
router.get('/:id/reviews', auth, async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.params.id })
      .populate('movie', 'title poster releaseYear')
      .sort('-createdAt');

    res.json({ reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /users/:id/watchlist - Get user's watchlist
router.get('/:id/watchlist', auth, async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.params.id })
      .populate('movie')
      .sort('-createdAt');

    res.json({ watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;