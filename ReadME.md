Movie Review Platform
A comprehensive movie review platform built with React (Vite) frontend and Node.js/Express backend with MongoDB. Users can browse movies, read and write reviews, rate films, and maintain a personal watchlist.

Features
User Authentication: Register, login, and user profile management

Movie Browsing: Browse movies with advanced filtering and search

Reviews & Ratings: Write reviews and rate movies (1-5 stars)

Watchlist: Add/remove movies to personal watchlist


Responsive Design: Mobile-friendly interface using Tailwind CSS

Tech Stack
Frontend
React 18 with Vite

Redux Toolkit for state management

React Router for navigation

Tailwind CSS for styling

Lucide React for icons

Axios for API calls

Backend
Node.js with Express.js

MongoDB with Mongoose ODM

JWT for authentication

Multer for file uploads

bcryptjs for password hashing

Setup and Installation
Prerequisites
Node.js (v14 or higher)

MongoDB (local installation or MongoDB Atlas)

 Backend Setup
 cd backend
npm install
Frontend Setup
cd frontend
npm install
Create a .env file in the backend directory:
MONGODB_URI=mongodb://localhost:27017/movie-review-platform
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_secure
PORT=5000
NODE_ENV=development
Start the Backend
cd backend
npm run dev
Backend will run on http://localhost:5000
Start the Frontend
cd frontend
npm run dev
Frontend will run on http://localhost:3000

API Documentation
Authentication Endpoints
Method	Endpoint	Description	Auth Required
POST	/api/auth/register	Register new user	No
POST	/api/auth/login	Login user	No
GET	/api/auth/me	Get current user	Yes
Movie Endpoints
Method	Endpoint	Description	Auth Required
GET	/api/movies	Get all movies (with filtering)	No
GET	/api/movies/:id	Get specific movie	No
POST	/api/movies	Create new movie	Yes (Admin)
PUT	/api/movies/:id	Update movie	Yes (Admin)
DELETE	/api/movies/:id	Delete movie	Yes (Admin)
Review Endpoints
Method	Endpoint	Description	Auth Required
GET	/api/reviews/:movieId	Get reviews for a movie	No
POST	/api/reviews/:movieId	Submit a review	Yes
PUT	/api/reviews/:reviewId	Update a review	Yes
DELETE	/api/reviews/:reviewId	Delete a review	Yes
User Endpoints
Method	Endpoint	Description	Auth Required
GET	/api/users/:id	Get user profile	Yes
PUT	/api/users/:id	Update user profile	Yes
GET	/api/users/:id/reviews	Get user's reviews	Yes
GET	/api/users/:id/watchlist	Get user's watchlist	Yes
Watchlist Endpoints
Method	Endpoint	Description	Auth Required
GET	/api/watchlist	Get user's watchlist	Yes
POST	/api/watchlist	Add to watchlist	Yes
DELETE	/api/watchlist/:movieId	Remove from watchlist	Yes
GET	/api/watchlist/check	Check if movie is in watchlist	Yes
Upload Endpoint
Method	Endpoint	Description	Auth Required
POST	/api/upload	Upload file (images)	Yes

Design Decisions
1. State Management
Used Redux Toolkit for centralized state management

Chosen over Context API for better devtools, middleware, and performance

Separate slices for auth, movies, and reviews

2. File Uploads
Implemented with Multer middleware

File size limit: 5MB

Only image files allowed (JPEG, PNG, GIF, etc.)

Files stored locally in uploads directory with unique filenames

3. Authentication
JWT-based authentication with secure HTTP-only cookies

Password hashing with bcryptjs (12 rounds)

Protected routes with authentication middleware

4. Database Design
MongoDB chosen for flexible schema (reviews, user profiles)

References between collections instead of embedding for scalability

Indexes on frequently queried fields (user IDs, movie IDs)

5. API Design
RESTful API design with consistent endpoints

Comprehensive error handling and validation

Pagination and filtering support for large datasets

6. UI/UX
Responsive design with Tailwind CSS

Loading states and error handling throughout

Intuitive filtering and search system

Accessible form controls and navigation