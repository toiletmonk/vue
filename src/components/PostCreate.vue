<script setup lang="ts">
import {usePostsStore} from "../stores/usePostsStore.ts";
import {useRouter} from "vue-router";
import {ref} from "vue";

const postsStore = usePostsStore();
const router = useRouter();
const title = ref("");
const content = ref("");
const price = ref<number|undefined>(undefined);

const savePost = async () => {
  if (!title.value || !content.value) return;
  try {
    await postsStore.createPost({
      title: title.value,
      content: content.value,
      price: price.value,
    })
    await router.push("/dashboard");
  } catch (err) {
    console.error(err);
  }
}
</script>

<template>
  <video autoplay muted loop playsinline
         class="absolute inset-0 w-full h-full object-cover opacity-10 z-5">
    <source src="/bg5.mp4" type="video/mp4" />
  </video>
  <div class="max-w-xl relative mx-auto p-4 z-10">
    <h1 class="text-2xl mt-15 font-bold mb-5">Create Post</h1>

    <div v-if="postsStore.loading" class="mb-2 text-blue-500">Saving ...</div>
    <div v-if="postsStore.error" class="mb-2 text-red-500">{{ postsStore.error }}</div>

    <input v-model="title" placeholder="Title" class="w-full mb-2 p-2 border rounded hover:border-blue-400 transition-colors duration-300" />
    <textarea v-model="content" placeholder="Content" class="w-full mb-2 p-2 border rounded hover:border-blue-400 transition-colors duration-300"></textarea>
    <input type="number" v-model.number="price" placeholder="Price" class="w-20 mb-2 p-2 border rounded hover:border-blue-400 transition-colors duration-300" />
    <button @click="savePost" :disabled="postsStore.loading" class="ml-5 px-4 py-2 rounded hover:bg-gray-500 cursor-pointer transition-colors duration-300">Save</button>
  </div>
</template>

<style scoped>

</style>