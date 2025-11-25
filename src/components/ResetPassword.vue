<script setup lang="ts">
import {ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";

const email = ref("")
const token = ref("")
const newPassword = ref("")
const newPasswordConfirmation = ref("")

const authStore = useAuthStore()

const resetPassword = async () => {
  try {
    await authStore.resetPassword({token: token.value, email: email.value, newPassword: newPassword.value, newPasswordConfirmation: newPasswordConfirmation.value})
    alert("Password reset successfully.")
  } catch (err) {
    console.error(err)
  }
}
</script>

<template>
  <div>
    <h1>Reset Password</h1>

    <input v-model="token" placeholder="Token" />
    <input v-model="email" placeholder="Email" />
    <input v-model="newPassword" placeholder="New Password" />
    <input v-model="newPasswordConfirmation" placeholder="New Password Confirmation" />

    <button @click="resetPassword" type="submit">Reset</button>
    <div v-if="authStore.loading">Loading...</div>
    <div v-if="authStore.error">{{authStore.error}}</div>
  </div>

</template>

<style scoped>

</style>