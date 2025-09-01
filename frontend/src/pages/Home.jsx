import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import MovieCard from '../components/MovieCard';
import { Play, TrendingUp, Star, Loader } from 'lucide-react';

const Home = () => {
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [featuredResponse, trendingResponse] = await Promise.all([
          api.get('/movies?limit=6&sort=-averageRating'),
          api.get('/movies?limit=6&sort=-reviewCount')
        ]);
        
        setFeaturedMovies(featuredResponse.data.movies);
        setTrendingMovies(trendingResponse.data.movies);
      } catch (error) {
        console.error('Error fetching movies:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Your Next Favorite Movie</h1>
            <p className="text-lg md:text-xl mb-8">Read reviews, rate films, and build your watchlist</p>
            <Link
              to="/movies"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
            >
              <Play className="mr-2" size={20} /> Explore Movies
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Movies */}
      <section className="py-12 container mx-auto px-4">
        <div className="flex items-center mb-8">
          <Star className="text-yellow-500 mr-2" size={28} />
          <h2 className="text-2xl md:text-3xl font-bold">Featured Movies</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredMovies.map(movie => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Trending Movies */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center mb-8">
            <TrendingUp className="text-red-500 mr-2" size={28} />
            <h2 className="text-2xl md:text-3xl font-bold">Trending Now</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingMovies.map(movie => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;