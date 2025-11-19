<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';

const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const isLoading = ref(false);

const auth = useAuthStore();
const router = useRouter();
const notyf = new Notyf();

const registerUser = async () => {
  if (!email.value || !password.value || !confirmPassword.value) {
    notyf.error('All fields are required.');
    return;
  }

  if (password.value !== confirmPassword.value) {
    notyf.error('Passwords do not match.');
    return;
  }

  isLoading.value = true;
  try {
    await auth.register(email.value, password.value);
    notyf.success('Registration successful! Please login.');
    router.push('/login');
  } catch (err) {
    console.error(err);
    notyf.error(err.response?.data?.message || 'Registration failed.');
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="container my-5" style="max-width: 400px;">
    <h3 class="mb-4 text-center">Register</h3>

    <div class="mb-3">
      <label class="form-label">Email</label>
      <input type="email" class="form-control" v-model="email" />
    </div>

    <div class="mb-3">
      <label class="form-label">Password</label>
      <input type="password" class="form-control" v-model="password" />
    </div>

    <div class="mb-3">
      <label class="form-label">Confirm Password</label>
      <input type="password" class="form-control" v-model="confirmPassword" />
    </div>

    <button
      class="btn btn-success w-100"
      @click="registerUser"
      :disabled="isLoading"
    >
      <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
      Register
    </button>
  </div>
</template>
