<script setup>
import { onMounted } from 'vue';
import { useMovieStore } from '../stores/movie';
import MovieCard from '../components/MovieCard.vue';
import { Notyf } from 'notyf';

const movieStore = useMovieStore();
const notyf = new Notyf();

onMounted(async () => {
  try {
    await movieStore.fetchMovies();
  } catch (err) {
    notyf.error('Failed to load movies.');
  }
});
</script>

<template>
  <div class="container my-4">
    <h2 class="mb-4">Movie Catalog</h2>
    
    <div v-if="movieStore.isLoading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else class="row g-3">
      <div v-for="movie in movieStore.movies" :key="movie._id" class="col-sm-6 col-md-4 col-lg-3">
        <MovieCard :movie="movie" />
      </div>
    </div>
  </div>
</template>
