import { Link } from 'react-router-dom';
import { Star, Calendar, Clock } from 'lucide-react';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
      <Link to={`/movie/${movie._id}`} className="flex-shrink-0">
        <img 
          src={movie.poster || '/placeholder-poster.jpg'} 
          alt={movie.title}
          className="w-full h-48 sm:h-56 md:h-64 object-cover"
          onError={(e) => {
            e.target.src = '/placeholder-poster.jpg';
          }}
        />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/movie/${movie._id}`}>
          <h3 className="font-bold text-lg mb-2 hover:text-blue-600 transition-colors line-clamp-1">
            {movie.title}
          </h3>
        </Link>
        
        <div className="flex items-center text-sm text-gray-600 mb-2 flex-wrap">
          <Calendar size={16} className="mr-1 flex-shrink-0" />
          <span className="mr-2">{movie.releaseYear}</span>
          <span className="mx-1 hidden sm:inline">•</span>
          <Clock size={16} className="mr-1 flex-shrink-0" />
          <span>{movie.duration} min</span>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            <Star size={16} className="text-yellow-500 fill-current mr-1" />
            <span className="font-semibold">{movie.averageRating?.toFixed(1) || 'N/A'}</span>
          </div>
          <span className="text-sm text-gray-600 ml-2">
            ({movie.reviewCount || 0} reviews)
          </span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {movie.genre?.slice(0, 3).map(genre => (
            <span 
              key={genre} 
              className="px-2 py-1 bg-gray-200 text-xs rounded-full"
            >
              {genre}
            </span>
          ))}
        </div>
        
        <p className="text-sm text-gray-700 line-clamp-3 flex-grow">
          {movie.synopsis}
        </p>
        
        <Link 
          to={`/movie/${movie._id}`}
          className="mt-4 inline-block text-blue-600 hover:text-blue-800 font-medium text-sm"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;