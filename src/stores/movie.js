import { defineStore } from 'pinia';
import axios from 'axios';
import { useAuthStore } from './auth';

const API_BASE = 'https://backend-api-for-moviecatalog.onrender.com';

export const useMovieStore = defineStore('movie', {
  state: () => ({
    movies: [],
    selectedMovie: null,
    isLoading: false,
    error: null
  }),

  actions: {
    //------------------------------------------
    // GET ALL MOVIES (public)
    //------------------------------------------
    async fetchMovies() {
      this.isLoading = true;
      this.error = null;

      try {
        const res = await axios.get(`${API_BASE}/movies`);
        this.movies = res.data;
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to fetch movies';
      } finally {
        this.isLoading = false;
      }
    },

    //------------------------------------------
    // GET MOVIE BY ID (public)
    //------------------------------------------
    async fetchMovie(id) {
      this.isLoading = true;
      this.error = null;

      try {
        const res = await axios.get(`${API_BASE}/movies/${id}`);
        this.selectedMovie = res.data;
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to fetch movie';
      } finally {
        this.isLoading = false;
      }
    },

    //------------------------------------------
    // ADD MOVIE (admin only)
    //------------------------------------------
    async addMovie(movie) {
      this.isLoading = true;
      const auth = useAuthStore();

      try {
        await axios.post(`${API_BASE}/movies`, movie, {
          headers: { Authorization: `Bearer ${auth.token}` }
        });

        await this.fetchMovies();
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to add movie';
        throw err;
      } finally {
        this.isLoading = false;
      }
    },

    //------------------------------------------
    // UPDATE MOVIE (admin only)
    // Backend route: PUT /movies/:movieId
    //------------------------------------------
    async updateMovie(id, movie) {
      this.isLoading = true;
      const auth = useAuthStore();

      try {
        await axios.put(`${API_BASE}/movies/${id}`, movie, {
          headers: { Authorization: `Bearer ${auth.token}` }
        });

        await this.fetchMovies();
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to update movie';
        throw err;
      } finally {
        this.isLoading = false;
      }
    },

    //------------------------------------------
    // DELETE MOVIE (admin only)
    //------------------------------------------
    async deleteMovie(id) {
      this.isLoading = true;
      const auth = useAuthStore();

      try {
        await axios.delete(`${API_BASE}/movies/${id}`, {
          headers: { Authorization: `Bearer ${auth.token}` }
        });

        await this.fetchMovies();
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to delete movie';
        throw err;
      } finally {
        this.isLoading = false;
      }
    },

    //------------------------------------------
    // ADD COMMENT (logged-in user)
    // Backend route: PATCH /movies/:movieId/comments
    //------------------------------------------
    async addComment(movieId, comment) {
      this.isLoading = true;
      const auth = useAuthStore();

      try {
        await axios.patch(
          `${API_BASE}/movies/${movieId}/comments`,
          { comment },
          {
            headers: { Authorization: `Bearer ${auth.token}` }
          }
        );

        await this.fetchMovie(movieId);
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || 'Failed to add comment';
        throw err;
      } finally {
        this.isLoading = false;
      }
    }
  }
});
