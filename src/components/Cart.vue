<script setup lang="ts">
import { onMounted } from 'vue';
import { useCartStore } from '../stores/useCartStore';

const cartStore = useCartStore();

onMounted(() => {
  cartStore.loadCart();
});
</script>

<template>
  <<div class="relative min-h-screen text-gray-200 p-10">

  <video autoplay muted loop playsinline
         class="absolute inset-0 w-full h-full object-cover z-0 opacity-10">
    <source src="/bg2.mp4" type="video/mp4" />
  </video>
  <div class="flex flex-col justify-center items-center gap-4 min-h-screen px-4 z-10 relative">
    <div class="w-full max-w-xl">
    <h2 class="text-2xl font-bold mb-6 text-gray-800">Your Cart</h2>

    <div v-if="cartStore.loading" class="text-center py-4 text-gray-500">Loading...</div>

    <div v-else-if="cartStore.items.length === 0" class="text-center py-4 text-gray-500">
      <p>Your cart is empty.</p>
    </div>

    <div v-else class="space-y-4 mb-5">
      <div v-for="item in cartStore.items" :key="item.id"
           class="flex justify-between items-center p-3 bg-gray-50 rounded-md shadow-sm">
        <span class="font-medium text-gray-700">{{ item.post?.title }} (x{{ item.quantity }})</span>
        <span class="text-sm text-gray-500">${{ Number(item.post?.price).toFixed(2) }}</span>
        <span class="font-semibold text-gray-800">${{ Number(cartStore.totalAmount).toFixed(2) }}</span>
      </div>
    </div>
    </div>
    <RouterLink to="/checkout" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors duration-300">Proceed to checkout.</RouterLink>
  </div>
  </div>
</template>