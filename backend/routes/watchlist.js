const express = require('express');
const Watchlist = require('../models/Watchlist');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /watchlist - Get user's watchlist
router.get('/', auth, async (req, res) => {
  try {
    const watchlist = await Watchlist.find({ user: req.user.userId })
      .populate('movie')
      .sort('-createdAt');

    res.json({ watchlist });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /watchlist - Add movie to watchlist
router.post('/', auth, async (req, res) => {
  try {
    const { movieId } = req.body;

    // Check if movie exists
    const movie = await Movie.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Check if already in watchlist
    const existingItem = await Watchlist.findOne({
      user: req.user.userId,
      movie: movieId
    });

    if (existingItem) {
      return res.status(400).json({ message: 'Movie already in watchlist' });
    }

    // Add to watchlist
    const watchlistItem = new Watchlist({
      user: req.user.userId,
      movie: movieId
    });

    await watchlistItem.save();
    await watchlistItem.populate('movie');
    
    res.status(201).json(watchlistItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /watchlist/:movieId - Remove from watchlist
router.delete('/:movieId', auth, async (req, res) => {
  try {
    const watchlistItem = await Watchlist.findOneAndDelete({
      user: req.user.userId,
      movie: req.params.movieId
    });

    if (!watchlistItem) {
      return res.status(404).json({ message: 'Movie not found in watchlist' });
    }

    res.json({ message: 'Removed from watchlist' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /watchlist/check - Check if movie is in watchlist
router.get('/check', auth, async (req, res) => {
  try {
    const { movieId } = req.query;
    
    const watchlistItem = await Watchlist.findOne({
      user: req.user.userId,
      movie: movieId
    });

    res.json({ isInWatchlist: !!watchlistItem });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;