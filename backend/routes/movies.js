const express = require('express');
const Movie = require('../models/Movie');
const auth = require('../middleware/auth');
const router = express.Router();

// GET /movies - Get all movies with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = '-createdAt',
      genre,
      year,
      rating,
      search
    } = req.query;

    const query = {};

    // Filter by genre
    if (genre) {
      query.genre = { $in: [new RegExp(genre, 'i')] };
    }

    // Filter by year
    if (year) {
      query.releaseYear = parseInt(year);
    }

    // Filter by minimum rating
    if (rating) {
      query.averageRating = { $gte: parseFloat(rating) };
    }

    // Search by title or director
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { director: { $regex: search, $options: 'i' } }
      ];
    }

    const movies = await Movie.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Movie.countDocuments(query);

    res.json({
      movies,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /movies/:id - Get specific movie
router.get('/:id', async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }
    res.json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /movies - Create new movie (admin only)
router.post('/', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    // Validate required fields
    const { title, genre, releaseYear, director, duration } = req.body;
    if (!title || !genre || !releaseYear || !director || !duration) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check if movie already exists
    const existingMovie = await Movie.findOne({ 
      title: new RegExp(`^${title}$`, 'i'),
      releaseYear 
    });

    if (existingMovie) {
      return res.status(400).json({ message: 'Movie already exists' });
    }

    const movie = new Movie({
      ...req.body,
      // Ensure cast is an array
      cast: Array.isArray(req.body.cast) ? req.body.cast : [],
      // Ensure genre is an array
      genre: Array.isArray(req.body.genre) ? req.body.genre : [req.body.genre]
    });

    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ message: errors.join(', ') });
    }
    res.status(400).json({ message: error.message });
  }
});

// POST /movies - Create new movie (admin only)
router.post('/', auth, async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;