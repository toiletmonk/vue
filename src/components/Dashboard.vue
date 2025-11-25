<script setup lang="ts">
import {usePostsStore} from "../stores/usePostsStore.ts";
import {useCartStore} from "../stores/useCartStore.ts";
import { useToast } from "vue-toast-notification";
import {ref, onMounted, watch} from "vue";
import { useDebounceFn } from '@vueuse/core'
import {useChatStore} from "../stores/useChatStore.ts";
import router from "../index.ts";

const postsStore = usePostsStore();
const chat = useChatStore();
const toast = useToast();
const cart = useCartStore();
const searchTerm = ref("");
const selectedCategory = ref("");
const sortBy = ref("created_at");
const sortDirection = ref("desc");
const minPrice = ref("")
const maxPrice = ref("")
const userMessage = ref("")
const isOpen = ref(false)
const selectedPost = ref<number | null>(null);

const loadPosts = (page = 1) => {
  postsStore.fetchPosts({
    page,
    search: searchTerm.value || undefined,
    category: selectedCategory.value || undefined,
    sortBy: sortBy.value || undefined,
    sortDirection: sortDirection.value || undefined,
    minPrice: minPrice.value ? Number(minPrice.value) : undefined,
    maxPrice: maxPrice.value ? Number(maxPrice.value) : undefined,
  })
}
onMounted(() => loadPosts())
watch(searchTerm, useDebounceFn(() => loadPosts(1), 500))
watch([selectedCategory, sortBy, sortDirection, minPrice, maxPrice], () => loadPosts(1));

const addToCart = async (postId: number, quantity: number) => {
  await cart.addItem(postId, quantity);
  toast.success("Added to cart");
}

const deletePost = async () => {
  if (!selectedPost.value) return;
  try {
    await postsStore.removePost(selectedPost.value);
    toast.success("Post deleted successfully");
  } catch (err) {
    toast.error("Failed to delete post");
  }
  selectedPost.value = null;
}

const removeItem = async (postId: number, quantity: number) => {
  await cart.removeItem(postId, quantity);
  toast.success("Removed from cart");
}

const sendMessage = async () => {
  if (!userMessage.value.trim()) return
  try {
    await chat.sendMessage(userMessage.value);
    userMessage.value = "";
  } catch (err) {
    toast.error("Failed to send message");
    console.error(err);
  }
}

const createPost = async () => {
  await router.push("/post/create");
}

</script>

<template>
  <div class="relative min-h-screen text-gray-200 p-10">

    <!-- Background video -->
    <video autoplay muted loop playsinline
           class="absolute inset-0 w-full h-full object-cover z-0 opacity-10">
      <source src="/bg2.mp4" type="video/mp4" />
    </video>

    <!-- Glass container -->
    <div class="z-10 relative bg-black/40 p-10 mt-10 rounded-3xl border border-white/10 shadow-2xl">

      <!-- Header -->
      <h1 class="text-3xl font-semibold text-gray-100 tracking-wide mb-8">
        Posts Dashboard
      </h1>
      <div class="flex gap-4 mb-5">
        <button @click="createPost"
                class="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors duration-300">
          Create Post
        </button>

        <select v-model="selectedPost" class="px-4 py-2 bg-white/20 text-black placeholder-gray-500 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-60">
          <option disabled value="">Select post</option>
          <option v-for="post in postsStore.items" :key="post.id" :value="post.id">{{ post.title }}</option>
        </select>

        <button @click="deletePost"
                class="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold transition-colors duration-300">
          Delete Post
        </button>
      </div>

      <!-- Filters -->
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        <input v-model="searchTerm" placeholder="Search..." class="p-2 rounded bg-white/20 text-black placeholder-black"/>
        <select v-model="selectedCategory" class="p-2 rounded bg-white/20 text-black">
          <option value="">All Categories</option>
          <option value="books">Meat</option>
          <option value="electronics">Vegetable</option>
          <option value="clothing">Fruit</option>
        </select>
        <select v-model="sortBy" class="p-2 rounded bg-white/20 text-black">
          <option value="created_at">Date</option>
          <option value="price">Price</option>
          <option value="title">Title</option>
        </select>
        <select v-model="sortDirection" class="p-2 rounded bg-white/20 text-black">
          <option value="asc">Asc</option>
          <option value="desc">Desc</option>
        </select>
        <input type="number" v-model="minPrice" placeholder="Min" class="p-2 rounded bg-white/20 text-white"/>
        <input type="number" v-model="maxPrice" placeholder="Max" class="p-2 rounded bg-white/20 text-white"/>
      </div>

      <!-- Posts Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="post in postsStore.items" :key="post.id" class="bg-black/30 p-4 rounded-lg border border-white/10 shadow-lg">
          <h3 class="text-xl font-semibold text-gray-100">{{ post.title }}</h3>
          <p class="mt-2 text-gray-300">${{ Number(post.price).toFixed(2) }}</p>
          <div class="flex gap-3 mt-4">
            <button @click="() => addToCart(post.id, 1)" class="px-3 py-2 rounded bg-green-600 hover:bg-green-500">Add</button>
            <button @click="() => removeItem(post.id, 1)" class="px-3 py-2 rounded bg-red-600 hover:bg-red-500">Delete</button>
          </div>
        </div>
      </div>

      <!-- Chat -->
      <div class="fixed bottom-4 right-4 z-50">
        <button @click="isOpen = !isOpen"
                class="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transition-colors">
          💬
        </button>

        <!-- Chat window -->
        <transition name="fade">
          <div v-if="isOpen" class="mt-2 w-80 bg-black/30 p-4 rounded-lg border border-white/10 shadow-lg">
            <h2 class="text-lg font-semibold text-gray-100 mb-2">Support Chat</h2>

            <!-- Messages -->
            <div class="h-48 overflow-y-auto space-y-2 p-2 bg-black/20 rounded-lg border border-white/10">
              <div v-for="(msg, i) in chat.messages" :key="i"
                   :class="msg.role === 'user' ? 'text-green-300' : 'text-gray-300'">
                {{ msg.content }}
              </div>
            </div>

            <!-- Input -->
            <div class="mt-2 flex gap-2">
              <input v-model="userMessage" @keyup.enter="sendMessage"
                     placeholder="Message..."
                     class="p-2 rounded bg-white/20 text-white flex-1"/>
              <button @click="sendMessage"
                      class="px-3 py-2 rounded bg-blue-600 hover:bg-blue-500 transition">
                {{ chat.loading ? "..." : "Send" }}
              </button>
            </div>
          </div>
        </transition>
      </div>

      <!-- Pagination -->
      <div class="flex justify-center items-center gap-6 mt-10">
        <button @click="() => loadPosts(postsStore.currentPage - 1)" :disabled="postsStore.currentPage === 1"
                class="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600">Prev</button>
        <span class="text-gray-300">Page <strong>{{ postsStore.currentPage }}</strong> / {{ postsStore.lastPage }}</span>
        <button @click="() => loadPosts(postsStore.currentPage + 1)" :disabled="postsStore.currentPage === postsStore.lastPage"
                class="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600">Next</button>
      </div>
    </div>
  </div>
</template>