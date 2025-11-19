<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';

const email = ref('');
const password = ref('');
const isLoading = ref(false);

const auth = useAuthStore();
const router = useRouter();
const notyf = new Notyf();

const loginUser = async () => {
  if (!email.value || !password.value) {
    notyf.error('Email and password are required.');
    return;
  }

  isLoading.value = true;
  try {
    await auth.login(email.value, password.value);
    notyf.success('Login successful!');
    router.push('/movies');
  } catch (err) {
    console.error(err);
    notyf.error(err.response?.data?.message || 'Login failed.');
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="container my-5" style="max-width: 400px;">
    <h3 class="mb-4 text-center">Login</h3>

    <div class="mb-3">
      <label class="form-label">Email</label>
      <input type="email" class="form-control" v-model="email" />
    </div>

    <div class="mb-3">
      <label class="form-label">Password</label>
      <input type="password" class="form-control" v-model="password" />
    </div>

    <button
      class="btn btn-primary w-100"
      @click="loginUser"
      :disabled="isLoading"
    >
      <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
      Login
    </button>
  </div>
</template>
