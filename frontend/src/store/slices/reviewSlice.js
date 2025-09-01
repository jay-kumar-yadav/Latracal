import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../services/api';

// Async thunks
export const fetchReviews = createAsyncThunk(
  'reviews/fetchReviews',
  async ({ movieId, params = {} }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/reviews/${movieId}`, { params });
      return { movieId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch reviews');
    }
  }
);

export const createReview = createAsyncThunk(
  'reviews/createReview',
  async ({ movieId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/reviews/${movieId}`, reviewData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create review');
    }
  }
);

export const updateReview = createAsyncThunk(
  'reviews/updateReview',
  async ({ reviewId, reviewData }, { rejectWithValue }) => {
    try {
      const response = await api.put(`/reviews/${reviewId}`, reviewData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update review');
    }
  }
);

export const deleteReview = createAsyncThunk(
  'reviews/deleteReview',
  async (reviewId, { rejectWithValue }) => {
    try {
      await api.delete(`/reviews/${reviewId}`);
      return reviewId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete review');
    }
  }
);

const reviewSlice = createSlice({
  name: 'reviews',
  initialState: {
    reviews: {},
    loading: false,
    error: null,
    pagination: {}
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearReviews: (state) => {
      state.reviews = {};
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch reviews
      .addCase(fetchReviews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchReviews.fulfilled, (state, action) => {
        state.loading = false;
        const { movieId, reviews, ...pagination } = action.payload;
        state.reviews[movieId] = reviews;
        state.pagination[movieId] = pagination;
      })
      .addCase(fetchReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create review
      .addCase(createReview.fulfilled, (state, action) => {
        const movieId = action.payload.movie;
        if (state.reviews[movieId]) {
          state.reviews[movieId].unshift(action.payload);
        }
      })
      // Update review
      .addCase(updateReview.fulfilled, (state, action) => {
        const movieId = action.payload.movie;
        if (state.reviews[movieId]) {
          const index = state.reviews[movieId].findIndex(review => review._id === action.payload._id);
          if (index !== -1) {
            state.reviews[movieId][index] = action.payload;
          }
        }
      })
      // Delete review
      .addCase(deleteReview.fulfilled, (state, action) => {
        // Find and remove the review from all movies
        Object.keys(state.reviews).forEach(movieId => {
          state.reviews[movieId] = state.reviews[movieId].filter(review => review._id !== action.payload);
        });
      });
  }
});

export const { clearError, clearReviews } = reviewSlice.actions;
export default reviewSlice.reducer;