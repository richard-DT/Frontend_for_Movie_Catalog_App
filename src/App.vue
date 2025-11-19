<!-- App.vue -->
<script setup>
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
</script>

<template>
  <div>
    <Navbar />
    <main class="py-4">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
/* Optional: basic padding for main content */
main {
  min-height: 80vh;
}
</style>
