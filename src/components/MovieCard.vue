<script setup>
import { useRouter } from 'vue-router';
const props = defineProps({
  movie: Object
});

const router = useRouter();

const viewMovie = () => {
  router.push(`/movies/${props.movie._id}`);
};
</script>

<template>
  <div class="card h-100 shadow-sm">
    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ movie.title }}</h5>
      <h6 class="card-subtitle mb-2 text-muted">{{ movie.director }} - {{ movie.year }}</h6>
      <p class="card-text flex-grow-1">{{ movie.description }}</p>
      <button class="btn btn-primary mt-auto" @click="viewMovie">View Movie</button>
    </div>
  </div>
</template>

<style scoped>
.card {
  transition: transform 0.2s;
}
.card:hover {
  transform: scale(1.03);
}
</style>
