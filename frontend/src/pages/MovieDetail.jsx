import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';
import ReviewForm from '../components/ReviewForm';
import StarRating from '../components/StarRating';
import LoadingSpinner from '../components/LoadingSpinner';
import { Calendar, Clock, Users, Star, Plus, Check, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [watchlistLoading, setWatchlistLoading] = useState(false);

  useEffect(() => {
    fetchMovieData();
    checkWatchlist();
  }, [id]);

  const fetchMovieData = async () => {
    try {
      setLoading(true);
      const [movieResponse, reviewsResponse] = await Promise.all([
        api.get(`/movies/${id}`),
        api.get(`/reviews/${id}`)
      ]);
      
      setMovie(movieResponse.data);
      setReviews(reviewsResponse.data.reviews || []);
    } catch (error) {
      console.error('Error fetching movie data:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkWatchlist = async () => {
    try {
      const response = await api.get('/watchlist/check', {
        params: { movieId: id }
      });
      setIsInWatchlist(response.data.isInWatchlist);
    } catch (error) {
      console.error('Error checking watchlist:', error);
    }
  };

  const toggleWatchlist = async () => {
    try {
      setWatchlistLoading(true);
      if (isInWatchlist) {
        await api.delete(`/watchlist/${id}`);
        setIsInWatchlist(false);
      } else {
        await api.post('/watchlist', { movieId: id });
        setIsInWatchlist(true);
      }
    } catch (error) {
      console.error('Error updating watchlist:', error);
    } finally {
      setWatchlistLoading(false);
    }
  };

  const handleReviewSubmitted = () => {
    fetchMovieData(); // Refresh reviews and movie rating
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <LoadingSpinner size="xl" />
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800">Movie not found</h1>
          <Link to="/movies" className="text-blue-600 hover:text-blue-800 mt-4 inline-block">
            ← Back to Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link 
          to="/movies" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Movies
        </Link>

        {/* Movie Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="relative">
            <img
              src={movie.poster || '/placeholder-poster.jpg'}
              alt={movie.title}
              className="w-full h-48 sm:h-64 md:h-96 object-cover"
              onError={(e) => {
                e.target.src = '/placeholder-poster.jpg';
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end p-4 md:p-6">
              <div className="text-white">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{movie.title}</h1>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-2 text-sm sm:text-base">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    <span>{movie.releaseYear}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock size={16} className="mr-1" />
                    <span>{movie.duration} min</span>
                  </div>
                  <div className="flex items-center">
                    <Star size={16} className="text-yellow-400 fill-current mr-1" />
                    <span>{movie.averageRating?.toFixed(1) || 'N/A'}</span>
                    <span className="ml-1">({movie.reviewCount} reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 md:p-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <h2 className="text-xl sm:text-2xl font-semibold">Movie Details</h2>
                  <button
                    onClick={toggleWatchlist}
                    disabled={watchlistLoading}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      isInWatchlist
                        ? 'bg-green-100 text-green-800 hover:bg-green-200'
                        : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                    }`}
                  >
                    {watchlistLoading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    ) : isInWatchlist ? (
                      <Check size={16} />
                    ) : (
                      <Plus size={16} />
                    )}
                    {isInWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Director</h3>
                    <p>{movie.director}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-700 mb-2">Cast</h3>
                    <div className="flex flex-wrap gap-1">
                      {movie.cast?.map(actor => (
                        <span key={actor} className="px-2 py-1 bg-gray-100 rounded-full text-sm">
                          {actor}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre?.map(genre => (
                      <span key={genre} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Synopsis</h3>
                  <p className="text-gray-800 leading-relaxed">{movie.synopsis}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-6">Reviews ({reviews.length})</h2>
          
          <ReviewForm movieId={id} onReviewSubmitted={handleReviewSubmitted} />
          
          {reviews.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {reviews.map(review => (
                <div key={review._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-300 rounded-full flex items-center justify-center">
                        <Users size={16} className="text-gray-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold">{review.user?.username || 'Anonymous'}</h4>
                        <p className="text-sm text-gray-600">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <StarRating rating={review.rating} editable={false} size={20} />
                  </div>
                  <p className="text-gray-800 leading-relaxed">{review.reviewText}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;