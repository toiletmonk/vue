<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
</script>

<template>
  <div class="min-h-screen bg-gray-100 text-gray-800">
  <Navbar />
    <main class="min-h-screen relative bg-gray-700"><router-view/></main>
  <Footer />
  </div>
</template>

<style>

</style>
