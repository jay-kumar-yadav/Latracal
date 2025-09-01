const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  genre: [{
    type: String,
    required: true
  }],
  releaseYear: {
    type: Number,
    required: true
  },
  director: {
    type: String,
    required: true
  },
  cast: [{
    type: String
  }],
  synopsis: {
    type: String,
    required: true
  },
  poster: {
    type: String,
    default: ''
  },
  duration: {
    type: Number,
    required: true
  },
  averageRating: {
    type: Number,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Update average rating when reviews change
movieSchema.methods.updateAverageRating = async function() {
  const Review = mongoose.model('Review');
  const stats = await Review.aggregate([
    { $match: { movie: this._id } },
    { $group: { _id: '$movie', averageRating: { $avg: '$rating' } } }
  ]);
  
  if (stats.length > 0) {
    this.averageRating = Math.round(stats[0].averageRating * 10) / 10;
  } else {
    this.averageRating = 0;
  }
  
  this.reviewCount = await Review.countDocuments({ movie: this._id });
  await this.save();
};

module.exports = mongoose.model('Movie', movieSchema);