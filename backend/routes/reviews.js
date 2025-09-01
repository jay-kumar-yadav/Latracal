const express = require('express');
const Review = require('../models/Review');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /reviews/:movieId - Get reviews for a movie
router.get('/:movieId', async (req, res) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt' } = req.query;
    
    const reviews = await Review.find({ movie: req.params.movieId })
      .populate('user', 'username')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Review.countDocuments({ movie: req.params.movieId });

    res.json({
      reviews,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /reviews/:movieId - Submit a review
router.post('/:movieId', auth, async (req, res) => {
  try {
    const { rating, reviewText } = req.body;

    // Check if movie exists
    const movie = await Movie.findById(req.params.movieId);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Check if user already reviewed this movie
    const existingReview = await Review.findOne({
      user: req.user.userId,
      movie: req.params.movieId
    });

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this movie' });
    }

    // Create new review
    const review = new Review({
      user: req.user.userId,
      movie: req.params.movieId,
      rating,
      reviewText
    });

    await review.save();
    await review.populate('user', 'username');
    
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;