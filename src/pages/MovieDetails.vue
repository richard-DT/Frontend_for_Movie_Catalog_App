<script setup>
import { onMounted, ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useMovieStore } from '../stores/movie';
import { useAuthStore } from '../stores/auth';
import { Notyf } from 'notyf';

const route = useRoute();
const movieStore = useMovieStore();
const auth = useAuthStore();
const notyf = new Notyf();

const commentText = ref('');
const isAddingComment = ref(false);

// Computed to check if user is logged in
const isLoggedIn = computed(() => !!auth.token);

// Fetch movie details on mount
onMounted(async () => {
  try {
    await movieStore.fetchMovie(route.params.id);
  } catch (err) {
    console.error(err);
    notyf.error('Failed to load movie details.');
  }
});

// Add comment using movieStore
const addComment = async () => {
  if (!commentText.value.trim()) {
    notyf.error('Comment cannot be empty.');
    return;
  }

  isAddingComment.value = true;
  try {
    await movieStore.addComment(route.params.id, commentText.value);
    commentText.value = '';
    notyf.success('Comment added successfully!');
  } catch (err) {
    console.error(err);
    notyf.error(movieStore.error || 'Failed to add comment.');
  } finally {
    isAddingComment.value = false;
  }
};
</script>

<template>
  <div class="container my-5" v-if="movieStore.selectedMovie">
    <h2>{{ movieStore.selectedMovie.title }}</h2>
    <h6 class="text-muted">{{ movieStore.selectedMovie.director }} - {{ movieStore.selectedMovie.year }}</h6>
    <p class="mt-3">{{ movieStore.selectedMovie.description }}</p>
    <p><strong>Genre:</strong> {{ movieStore.selectedMovie.genre }}</p>

    <hr />

    <h5>Comments</h5>

    <div v-if="movieStore.selectedMovie.comments.length === 0" class="text-muted mb-3">
      No comments yet.
    </div>

    <ul class="list-group mb-3">
      <li
        v-for="c in movieStore.selectedMovie.comments"
        :key="c._id"
        class="list-group-item"
      >
        <strong>{{ c.userId }}</strong>: {{ c.comment }}
      </li>
    </ul>

    <div v-if="isLoggedIn">
      <textarea
        v-model="commentText"
        class="form-control mb-2"
        rows="3"
        placeholder="Add a comment..."
      ></textarea>
      <button
        class="btn btn-primary"
        @click="addComment"
        :disabled="isAddingComment || movieStore.isLoading"
      >
        <span v-if="isAddingComment || movieStore.isLoading" class="spinner-border spinner-border-sm me-2"></span>
        Add Comment
      </button>
    </div>

    <div v-else class="text-muted">
      Please login to add comments.
    </div>
  </div>

  <div v-else class="text-center my-5">
    <div class="spinner-border text-primary" role="status">
      <span class="visually-hidden">Loading...</span>
    </div>
  </div>
</template>
