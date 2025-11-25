<script setup lang="ts">
import {useAuthStore} from "../stores/useAuthStore.ts";
import {useRouter} from "vue-router";

const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout()
  router.push("/login")
}
</script>
<template>
  <nav class="fixed top-0 left-0 w-full bg-white/10 backdrop-blur-md border-b border-white/10 z-50">
    <div class="max-w-7xl mx-auto px-0 py-4 flex justify-between items-center">
      <RouterLink to="/" class="flex items-center gap-2">
        <img src="/vite.svg" alt="Logo" class="h-8 w-8" />
        <span class="text-xl font-bold text-white hover:text-blue-400 transition-colors duration-300">
          FreshBites
        </span>
      </RouterLink>

      <div class="flex ml-10 gap-6">
        <template v-if="!authStore.isAuthenticated">
          <RouterLink to="/" class="py-1 text-white font-bold hover:text-blue-400 transition-colors duration-300">
            Home
          </RouterLink>
          <RouterLink to="/about" class="py-1 text-white font-bold hover:text-blue-400 transition-colors duration-300">
            About
          </RouterLink>
          <RouterLink to="/login" class="text-white font-bold py-1 rounded hover:text-blue-400 transition-colors duration-300">
            Login
          </RouterLink>
          <RouterLink to="/register" class="text-white font-bold py-1 rounded hover:text-blue-400 transition-colors duration-300">
            Register
          </RouterLink>
          <button onclick="window.scrollTo({ top: 500, behavior: 'smooth' })"
                  class="px-4 py-1 bg-white/20 text-white font-bold rounded-lg hover:bg-white/30 hover:text-blue-400 transition-colors duration-300">
            Contact
          </button>
        </template>

        <template v-else>
          <RouterLink to="/dashboard" class="text-white hover:text-blue-400 transition-colors duration-300">
            Dashboard
          </RouterLink>
          <RouterLink to="/cart" class="text-white hover:text-blue-400 transition-colors duration-300">
            Cart
          </RouterLink>
          <button @click="logout" class="text-white px-4 rounded hover:underline cursor-pointer hover:bg-red-600 transition-colors duration-300">Logout</button>
        </template>
      </div>
    </div>
  </nav>
</template>


<style scoped>

</style>
