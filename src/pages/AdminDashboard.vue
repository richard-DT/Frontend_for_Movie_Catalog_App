<script setup>
import { onMounted, ref } from 'vue';
import { useMovieStore } from '../stores/movie';
import { useAuthStore } from '../stores/auth';
import { Notyf } from 'notyf';
import { Modal } from 'bootstrap'; // <-- Fix here
import 'bootstrap/dist/css/bootstrap.min.css';
import 'notyf/notyf.min.css';

const movieStore = useMovieStore();
const auth = useAuthStore();
const notyf = new Notyf();

const modalTitle = ref('');
const modalMovie = ref({
  title: '',
  director: '',
  year: '',
  description: '',
  genre: ''
});
const isSaving = ref(false);
let currentMovieId = ref(null);

// Fetch movies on mount
onMounted(async () => {
  try {
    await movieStore.fetchMovies();
  } catch {
    notyf.error('Failed to load movies.');
  }
});

// Open modal for Add or Update
const openModal = (movie = null) => {
  if (movie) {
    modalTitle.value = 'Update Movie';
    currentMovieId.value = movie._id;
    modalMovie.value = { ...movie };
  } else {
    modalTitle.value = 'Add Movie';
    currentMovieId.value = null;
    modalMovie.value = {
      title: '',
      director: '',
      year: '',
      description: '',
      genre: ''
    };
  }

  const myModal = new Modal(document.getElementById('movieModal'));
  myModal.show();
};

// Save movie (Add or Update)
// Save movie (Add or Update)
async function saveMovie() {
  try {
    isSaving.value = true;

    // Remove _id or id before sending to backend
    const { _id, id, ...cleanMovie } = modalMovie.value;

    if (currentMovieId.value) {
      // Update movie
      await movieStore.updateMovie(currentMovieId.value, cleanMovie);
      notyf.success("Movie updated successfully!");
    } else {
      // Add movie
      await movieStore.addMovie(cleanMovie);
      notyf.success("Movie added successfully!");
    }

    // Close modal
    const modal = Modal.getInstance(document.getElementById("movieModal"));
    modal.hide();

  } catch (err) {
    console.error(err);
    notyf.error("Failed to save movie.");
  } finally {
    isSaving.value = false;
  }
}



// Delete movie
const deleteMovie = async (id) => {
  if (!confirm('Are you sure you want to delete this movie?')) return;

  try {
    await movieStore.deleteMovie(id);
    notyf.success('Movie deleted successfully!');
  } catch {
    notyf.error(movieStore.error || 'Failed to delete movie.');
  }
};
</script>

<template>
  <div class="container my-5">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h2>Admin Dashboard</h2>
      <button class="btn btn-success" @click="openModal()">Add Movie</button>
    </div>

    <div v-if="movieStore.isLoading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <table v-else class="table table-striped table-bordered">
      <thead class="table-dark">
        <tr>
          <th>Title</th>
          <th>Director</th>
          <th>Year</th>
          <th>Genre</th>
          <th>Description</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="movie in movieStore.movies" :key="movie._id">
          <td>{{ movie.title }}</td>
          <td>{{ movie.director }}</td>
          <td>{{ movie.year }}</td>
          <td>{{ movie.genre }}</td>
          <td>{{ movie.description }}</td>
          <td>
            <button class="btn btn-primary btn-sm me-2" @click="openModal(movie)">Update</button>
            <button class="btn btn-danger btn-sm" @click="deleteMovie(movie._id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Movie Modal -->
  <div
    class="modal fade"
    id="movieModal"
    tabindex="-1"
    aria-labelledby="movieModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title" id="movieModalLabel">{{ modalTitle }}</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          <div class="mb-3">
            <label class="form-label">Title</label>
            <input type="text" class="form-control" v-model="modalMovie.title" />
          </div>
          <div class="mb-3">
            <label class="form-label">Director</label>
            <input type="text" class="form-control" v-model="modalMovie.director" />
          </div>
          <div class="mb-3">
            <label class="form-label">Year</label>
            <input type="number" class="form-control" v-model="modalMovie.year" />
          </div>
          <div class="mb-3">
            <label class="form-label">Genre</label>
            <input type="text" class="form-control" v-model="modalMovie.genre" />
          </div>
          <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea class="form-control" rows="3" v-model="modalMovie.description"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          <button class="btn btn-primary" @click="saveMovie" :disabled="isSaving">
            <span v-if="isSaving" class="spinner-border spinner-border-sm me-2"></span>
            Save
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
