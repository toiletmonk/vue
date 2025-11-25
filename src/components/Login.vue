<script setup lang="ts">
import {ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";
import {oauthRedirect} from "../api/auth.ts";
import router from "../index.ts";

const email = ref("")
const password = ref("")
const authStore = useAuthStore()

const loginUser = async () => {
  const payload = {
    email: email.value,
    password: password.value,
  }
  try {
    await authStore.login(payload)
    console.log('Redirecting.')
    await router.push("/dashboard")
  } catch (err) {
    console.error(err)
  }
}

const loginGoogle = () => oauthRedirect("google")
const loginGithub = () => oauthRedirect("github")
const loginFacebook = () => oauthRedirect("facebook")
</script>

<template>
  <video autoplay muted loop playsinline
         class="absolute inset-0 w-full h-full object-cover">
    <source src="/bg3.mp4" type="video/mp4" />
  </video>
  <div class="bg-gray-700 flex flex-col justify-center items-center min-h-screen text-black">
    <form @submit.prevent="loginUser" class="flex flex-col gap-4 w-80 bg-black/30 p-6 rounded-lg backdrop-blur-md">
      <input type="email" v-model="email" placeholder="Email" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <input type="password" v-model="password" placeholder="Password" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <button type="submit" class="p-2 rounded bg-blue-600 hover:bg-blue-500 transition">Login</button>
      <p v-if="authStore.error" class="text-red-400 text-sm">{{ authStore.error }}</p>
      <RouterLink to="/forgot-password" class="text-blue-400 hover:underline">Forgot Password?</RouterLink>
      <button type="button" @click="loginGoogle" class="px-4 mt-3 py-2 rounded bg-red-500 hover:bg-red-400 transition">
        Login with Google
      </button>
      <button type="button" @click="loginGithub" class="px-4 py-2 rounded bg-gray-800 hover:bg-gray-700 transition">
        Login with Github
      </button>
      <button type="button" @click="loginFacebook" class="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 transition">
        Login with Facebook
      </button>
    </form>

    <div v-if="authStore.loading">Loading ...</div>
    <div v-if="authStore.error">{{authStore.error}}</div>
  </div>
</template>

<style scoped>

</style>