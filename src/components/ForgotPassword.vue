<script setup lang="ts">
import {ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";

const authStore = useAuthStore();
const email = ref("")
const forgotPassword = async () => {
  try {
    await authStore.forgotPassword(email.value)
    alert("Reset email sent.")
  } catch (err) {
    console.error(err)
  }
}
</script>

<template>
  <div class="flex flex-col justify-center items-center gap-4 min-h-screen">
    <h1 class="font-bold">Forgot Password</h1>
    <input v-model="email" placeholder="Email address" class="border rounded-2xl p-2 placeholder-gray-400 hover:border-blue-500 focus:outline-none focus:border-blue-500 transition-colors duration-300"/>
    <button @click="forgotPassword" class="border rounded-2xl p-2 hover:text-blue-500 font-bold transition-colors duration-300">Send Email</button>
    <div v-if="authStore.loading">Loading...</div>
    <div v-if="authStore.error">{{authStore.error}}</div>
  </div>
</template>

<style scoped>

</style>