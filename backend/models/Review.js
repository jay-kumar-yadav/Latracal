const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  reviewText: {
    type: String,
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 1000
  }
}, {
  timestamps: true
});

// Prevent duplicate reviews from the same user
reviewSchema.index({ user: 1, movie: 1 }, { unique: true });

// Update movie average rating when a review is saved
reviewSchema.post('save', async function() {
  const Movie = mongoose.model('Movie');
  const movie = await Movie.findById(this.movie);
  if (movie) {
    await movie.updateAverageRating();
  }
});

// Update movie average rating when a review is removed
reviewSchema.post('remove', async function() {
  const Movie = mongoose.model('Movie');
  const movie = await Movie.findById(this.movie);
  if (movie) {
    await movie.updateAverageRating();
  }
});

module.exports = mongoose.model('Review', reviewSchema);