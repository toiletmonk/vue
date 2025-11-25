<script setup lang="ts">
import {onMounted, reactive, ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";
import {useAsync} from "../composable/useAsync.ts";
import * as api from "../api/account"

const auth = useAuthStore()
const profile = ref<Profile>({} as Profile)
const loading = ref<boolean>(false)
const error = ref<string | null>(null)

const fetchProfile = () => {
  return useAsync<Profile>(async () => {
    profile.value = await api.fetchProfile()
    return profile.value
  }, {loading, error})
}

const updateProfile = (profileData: Profile) => {
  return useAsync(async () => {
    profile.value = await api.updateProfile(profileData)
  }, {loading, error}, profileData)
}

const formData = reactive<Profile>({
  email: "",
  name: "",
  avatar: null
})
const preview = ref<string | null>(null)

onMounted(async () => {
  await fetchProfile()
  formData.email = profile.value.email
  formData.name = profile.value.name
})

const onFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    formData.avatar = file
    preview.value = URL.createObjectURL(file)
  }
}

const submitProfile = async () => {
  await updateProfile(formData)
}

const currentPassword = ref<string>('')
const newPassword = ref<string>('')
const newPasswordConfirmation = ref<string>('')
const successMessage = ref<string>('')

const handlePasswordChange = async (auth: { changePassword: (current:string, next:string, confirm:string) => Promise<void>, loading: {value:boolean}, error: {value:string | null} }) => {
  successMessage.value = ''
  if (newPassword.value !== newPasswordConfirmation.value) {
    auth.error.value = 'Passwords do not match'
    return
  }
  await useAsync<void>(
      () =>
          auth.changePassword(
              currentPassword.value,
              newPassword.value,
              newPasswordConfirmation.value
          ),
      { loading: auth.loading, error: auth.error }
  )

  successMessage.value = 'Password changed successfully'
  currentPassword.value = ''
  newPassword.value = ''
  newPasswordConfirmation.value = ''
}
</script>

<template>
  <div class="account-settings">

    <h2>Edit Profile</h2>
    <div v-if="error" class="error">{{ error }}</div>
    <form @submit.prevent="submitProfile">
      <div>
        <label>Full Name</label>
        <input v-model="formData.name" required />
      </div>
      <div>
        <label>Email</label>
        <input type="email" v-model="formData.email" required />
      </div>
      <div>
        <label>Avatar</label>
        <input type="file" @change="onFileChange" />
        <img v-if="preview" :src="preview" alt="Avatar Preview" width="100" />
      </div>
      <button type="submit" :disabled="loading">
        {{ loading ? "Saving..." : "Save" }}
      </button>
    </form>

    <h2>Change Password</h2>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="successMessage" class="success">{{ successMessage }}</div>
    <form @submit.prevent="() => handlePasswordChange">
      <div>
        <label>Current password</label>
        <input type="password" v-model="currentPassword" required/>
      </div>
      <div>
        <label>New password</label>
        <input type="password" v-model="newPassword" required />
      </div>
      <div>
        <label>New password confirmation</label>
        <input type="password" v-model="newPasswordConfirmation" required />
      </div>
      <button type="submit" :disabled="auth.loading">
        {{ auth.loading ? 'Changing ...' : 'Change password' }}
      </button>
    </form>

  </div>
</template>

