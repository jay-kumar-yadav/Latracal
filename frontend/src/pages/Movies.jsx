import { useState, useEffect } from 'react';
import { api } from '../services/api';
import MovieCard from '../components/MovieCard';
import SearchFilter from '../components/SearchFilter';
import LoadingSpinner from '../components/LoadingSpinner';
import { ChevronLeft, ChevronRight, Film } from 'lucide-react';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    genre: '',
    year: '',
    minRating: '',
    sort: '-createdAt',
    search: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 12
  });

  useEffect(() => {
    fetchMovies();
  }, [filters, pagination.page]);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        sort: filters.sort,
        ...(filters.genre && { genre: filters.genre }),
        ...(filters.year && { year: filters.year }),
        ...(filters.minRating && { rating: filters.minRating }),
        ...(filters.search && { search: filters.search })
      };

      const response = await api.get('/movies', { params });
      setMovies(response.data.movies);
      setPagination(prev => ({
        ...prev,
        page: response.data.currentPage,
        totalPages: response.data.totalPages,
        total: response.data.total
      }));
    } catch (error) {
      console.error('Error fetching movies:', error);
      setError('Failed to load movies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleSearch = (searchTerm) => {
    setFilters({ ...filters, search: searchTerm });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setPagination(prev => ({ ...prev, page: newPage }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderPaginationButtons = () => {
    const buttons = [];
    const maxVisibleButtons = 5;
    const halfVisible = Math.floor(maxVisibleButtons / 2);
    
    let startPage = Math.max(1, pagination.page - halfVisible);
    let endPage = Math.min(pagination.totalPages, startPage + maxVisibleButtons - 1);
    
    if (endPage - startPage + 1 < maxVisibleButtons) {
      startPage = Math.max(1, endPage - maxVisibleButtons + 1);
    }

    // Previous button
    buttons.push(
      <button
        key="prev"
        onClick={() => handlePageChange(pagination.page - 1)}
        disabled={pagination.page === 1}
        className="flex items-center justify-center px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
    );

    // First page button if needed
    if (startPage > 1) {
      buttons.push(
        <button
          key={1}
          onClick={() => handlePageChange(1)}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          1
        </button>
      );
      if (startPage > 2) {
        buttons.push(
          <span key="ellipsis1" className="px-2 py-2">
            ...
          </span>
        );
      }
    }

    // Page number buttons
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            pagination.page === i
              ? 'bg-blue-600 text-white border border-blue-600'
              : 'bg-white border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {i}
        </button>
      );
    }

    // Last page button if needed
    if (endPage < pagination.totalPages) {
      if (endPage < pagination.totalPages - 1) {
        buttons.push(
          <span key="ellipsis2" className="px-2 py-2">
            ...
          </span>
        );
      }
      buttons.push(
        <button
          key={pagination.totalPages}
          onClick={() => handlePageChange(pagination.totalPages)}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          {pagination.totalPages}
        </button>
      );
    }

    // Next button
    buttons.push(
      <button
        key="next"
        onClick={() => handlePageChange(pagination.page + 1)}
        disabled={pagination.page === pagination.totalPages}
        className="flex items-center justify-center px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
      >
        <ChevronRight size={20} />
      </button>
    );

    return buttons;
  };

  if (loading && movies.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <LoadingSpinner size="xl" />
            <p className="mt-4 text-gray-600">Loading movies...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Film className="text-blue-600 mr-2" size={32} />
            <h1 className="text-3xl font-bold text-gray-900">Browse Movies</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover amazing movies, filter by genre, year, or rating, and find your next favorite film.
          </p>
        </div>

        {/* Search and Filters */}
        <SearchFilter onFilter={handleFilter} onSearch={handleSearch} />

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Results Count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {movies.length} of {pagination.total} movies
          </p>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Items per page:</span>
            <select
              value={pagination.limit}
              onChange={(e) => setPagination(prev => ({ ...prev, limit: parseInt(e.target.value), page: 1 }))}
              className="px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={36}>36</option>
            </select>
          </div>
        </div>

        {/* Movies Grid */}
        {movies.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Film size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No movies found</h3>
            <p className="text-gray-600 mb-4">
              {filters.search || filters.genre || filters.year || filters.minRating
                ? "Try adjusting your search or filter criteria."
                : "There are no movies available at the moment."}
            </p>
            {(filters.search || filters.genre || filters.year || filters.minRating) && (
              <button
                onClick={() => {
                  setFilters({
                    genre: '',
                    year: '',
                    minRating: '',
                    sort: '-createdAt',
                    search: ''
                  });
                  setPagination(prev => ({ ...prev, page: 1 }));
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {movies.map(movie => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 flex-wrap">
                {renderPaginationButtons()}
                
                {/* Page Info */}
                <div className="ml-4 text-sm text-gray-600">
                  Page {pagination.page} of {pagination.totalPages}
                </div>
              </div>
            )}
          </>
        )}

        {/* Quick Navigation */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Navigation</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => handleFilter({ sort: '-averageRating', genre: '', year: '', minRating: '' })}
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center"
            >
              <div className="text-2xl font-bold text-blue-600 mb-2">⭐</div>
              <p className="text-sm font-medium">Top Rated</p>
            </button>
            <button
              onClick={() => handleFilter({ sort: '-releaseYear', genre: '', year: '', minRating: '' })}
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center"
            >
              <div className="text-2xl font-bold text-green-600 mb-2">🎬</div>
              <p className="text-sm font-medium">New Releases</p>
            </button>
            <button
              onClick={() => handleFilter({ sort: '-reviewCount', genre: '', year: '', minRating: '' })}
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center"
            >
              <div className="text-2xl font-bold text-purple-600 mb-2">💬</div>
              <p className="text-sm font-medium">Most Reviewed</p>
            </button>
            <button
              onClick={() => handleFilter({ sort: 'title', genre: '', year: '', minRating: '' })}
              className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors text-center"
            >
              <div className="text-2xl font-bold text-orange-600 mb-2">🔤</div>
              <p className="text-sm font-medium">A-Z</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Movies;