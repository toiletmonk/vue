<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {useAuthStore} from "../stores/useAuthStore.ts";
import {onMounted} from "vue";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

onMounted(async () => {
  const token = String(route.query.token);
  const code = String(route.query.code);

  if (token) {
    try {
      await authStore.oauthLogin(token, code)
      router.push("/dashboard")
    } catch (err) {
      console.error(err)
    }
  } else {
    authStore.error = "Invalid callback"
  }
})
</script>

<template>
  <div>
    <a :href="`/oauth/redirect/google`">Google</a>
    <a :href="`/oauth/redirect/facebook`">Facebook</a>
    <a :href="`/oauth/redirect/github`">GitHub</a>
    <p v-if="authStore.loading">Loading...</p>
    <p v-if="authStore.error">{{authStore.error}}</p>
  </div>
</template>

<style scoped>

</style>