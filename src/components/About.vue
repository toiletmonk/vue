<script setup lang="ts">
import {onMounted, ref} from "vue";
const aboutText = ref<string[]>([]);

onMounted(() => {
  aboutText.value = [
    "At FreshBites, we are passionate about bringing delicious, high-quality meals and fresh ingredients straight to your home. From gourmet dishes to everyday staples, our team curates a selection of foods that delight every taste. Whether you’re cooking at home, hosting a dinner, or craving a quick snack, we’ve got you covered.",
    "Our mission is to make healthy, tasty food accessible, convenient, and enjoyable. Join us on a journey to explore flavors from around the world, discover new favorites, and make every meal a memorable experience."
  ];
});
</script>

<template>
  <div class="relative min-h-screen">
    <video autoplay muted loop playsinline
           class="absolute inset-0 w-full h-full object-cover">
      <source src="/bg4.mp4" type="video/mp4" />
    </video>

    <div class="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <h1 class="text-4xl font-bold text-white mb-6">About FreshBites</h1>
      <p v-for="(line, i) in aboutText" :key="i" class="text-white leading-relaxed max-w-2xl mt-4">
        {{ line }}
      </p>
    </div>
  </div>
</template>

<style scoped>

</style>