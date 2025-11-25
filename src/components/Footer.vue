<script setup lang="ts">

</script>

<template>
  <footer class="bg-gray-900 text-gray-300 relative z-20">
    <div class="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div>
        <h2 class="text-xl font-semibold text-white mb-4">About</h2>
        <p class="text-sm leading-relaxed">We are a global online food store. Discover delicious meals and fresh ingredients delivered straight to your doorstep...</p>
      </div>
      <div>
        <h2 class="text-xl font-semibold text-white mb-4">Quick links</h2>
        <ul class="space-y-2">
          <li><a href="./Home.vue" class="hover:text-white transition">Home</a></li>
          <li><a href="./About.vue" class="hover:text-white transition">About</a></li>
          <li><a href="./Contact.vue" class="hover:text-white transition">Contact</a></li>
        </ul>
      </div>
      <div>
        <h2 class="text-xl font-semibold text-white mb-4">Contact</h2>
        <ul class="space-y-2">
          <li>Email: <a href="mailto:your@email.com" class="hover:text-white">your@email.com</a></li>
          <li>Phone: <a href="#" class="hover:text-white">+123 456 789</a></li>
        </ul>
        <button onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"
                class="mt-6 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition">
          Back to top ↑
        </button>
      </div>
    </div>
    <div class="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
      © 2025 Your Company. All rights reserved.
    </div>
  </footer>
</template>

<style scoped>

</style>