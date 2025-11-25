<script setup lang="ts">
import {ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";
import {useRouter} from "vue-router";
import {oauthRedirect} from "../api/auth.ts";

const email = ref("");
const name = ref("");
const password = ref("");
const password_confirmation = ref("");

const authStore = useAuthStore();
const router = useRouter();

const registerUser = async () => {
  const payload = {
    email: email.value,
    name: name.value,
    password: password.value,
    password_confirmation: password_confirmation.value,
  }

  try {
    await authStore.register(payload);
    console.log("User registered successfully.");
  } catch (err) {
    console.error(err);
  }
  router.push("/login");
}
const loginGoogle = () => oauthRedirect("google")
const loginGithub = () => oauthRedirect("github")
const loginFacebook = () => oauthRedirect("facebook")
</script>

<template>
  <video autoplay muted loop playsinline
         class="absolute inset-0 w-full h-full object-cover">
    <source src="/bg1.mp4" type="video/mp4" />
  </video>
  <div class="flex flex-col items-center justify-center min-h-screen text-black">
    <form @submit.prevent="registerUser" class="flex flex-col gap-4 w-80 bg-black/30 p-6 rounded-lg backdrop-blur-md ">
      <input type="email" v-model="email" placeholder="Email" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <input type="text" v-model="name" placeholder="Name" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <input type="password" v-model="password" placeholder="Password" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <input type="password" v-model="password_confirmation" placeholder="Password confirmation" class="p-2 rounded-xl bg-white/20 text-white placeholder-white"/>
      <button type="submit" class="p-2 rounded bg-blue-600 hover:bg-blue-500 transition">Sign Up</button>
      <p v-if="authStore.error" class="text-red-400 text-sm">{{ authStore.error }}</p>
      <button @click="loginGoogle" class="px-4 mt-3 py-2 rounded bg-red-500 hover:bg-red-400 transition">
        Login with Google
      </button>
      <button @click="loginGithub" class="px-4 py-2 rounded bg-gray-800 hover:bg-gray-700 transition">
        Login with Github
      </button>
      <button @click="loginFacebook" class="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 transition">
        Login with Facebook
      </button>
    </form>
  </div>
</template>

<style scoped>

</style>