import { useState } from 'react';
import { Star } from 'lucide-react';

const StarRating = ({ rating, setRating, editable = true, size = 24 }) => {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex">
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => editable && setRating(ratingValue)}
              className="hidden"
            />
            <Star
              size={size}
              className={`cursor-pointer transition-colors ${
                ratingValue <= (hover || rating)
                  ? 'text-yellow-500 fill-current'
                  : 'text-gray-300'
              }`}
              onMouseEnter={() => editable && setHover(ratingValue)}
              onMouseLeave={() => editable && setHover(0)}
            />
          </label>
        );
      })}
    </div>
  );
};

export default StarRating;