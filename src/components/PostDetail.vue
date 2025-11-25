<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {usePostsStore} from "../stores/usePostsStore.ts";
import {onMounted, ref} from "vue";
import NotFound from "./NotFound.vue";

const router = useRouter();
const route = useRoute();
const postsStore = usePostsStore();
const post = ref<Post|null>(null)

const loadPosts = async () => {
  await postsStore.fetchPosts({
    page: 1,
    category_id: 1,
    search: ""
  })
  post.value = postsStore.postById(Number(route.params.id)) || null
}

const handleUpdate = async () => {
  if (!post.value) return;
  try {
    await postsStore.updatePost(post.value.id, {...post.value})
    await router.push('/dashboard')
  } catch (err) {
    console.error(err);
  }
}

const handleRemove = async () => {
  if (!post.value) return;
  try {
    await postsStore.removePost(post.value.id);
    await router.push('/dashboard')
  } catch (err) {
    console.error(err);
  }
}
onMounted(loadPosts);

</script>

<template>
  <div class="max-w-xl mx-auto p-4">
    <div v-if="post">
      <h1 class="text-2xl font-bold mb-4">Edit post</h1>
      <div v-if="postsStore.loading" class="mb-2 text-blue-500">Updating</div>
      <div v-if="postsStore.error" class="mb-2 text-red-500">{{postsStore.error}}</div>
      <input v-model="post.title" type="text" placeholder="Enter title" class="w-full mb-2 p-2 rounded"/>
      <textarea v-model="post.content" placeholder="Enter content" class="w-full mb-2 p-2 rounded" ></textarea>
      <input v-model="post.price" type="text" placeholder="Enter price" class="w-full mb-2 p-2 rounded"/>
      <input v-model="post.stock" type="text" placeholder="Enter stock" class="w-full mb-2 p-2 rounded"/>
      <button @click="handleUpdate" :disabled="postsStore.loading" class="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors duration-300">Update</button>
      <button @click="handleRemove" :disabled="postsStore.loading" class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors duration-300">Remove</button>
    </div>
    <div v-if="postsStore.loading" class="text-blue-500">Loading post...</div>
    <NotFound v-else />
  </div>

</template>

<style scoped>

</style>