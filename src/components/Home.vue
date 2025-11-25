<template>
  <div class="relative min-h-screen">
    <video autoplay muted loop playsinline
           class="absolute inset-0 w-full h-full object-cover">
      <source src="/bg2.mp4" type="video/mp4" />
    </video>

    <div class="relative z-20 flex flex-col items-center justify-center min-h-screen text-white">
      <h1 class="text-5xl font-bold mb-4">Welcome to FreshBites Store!</h1>
      <p class="text-lg mb-8"></p>
      <RouterLink to="/login" class="px-6 py-2 bg-blue-600 rounded hover:bg-blue-700 transition">Login</RouterLink>
    </div>
  </div>
</template>
<script setup lang="ts">
</script>