<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();
const type = route.query.type || "success";

const title = computed(() => {
  if (type === "success") return "Payment Successful🎉"
  if (type === "failure") return "Payment Failed❌"
  if (type === "cancel") return "Payment Cancelled⚠️"
});

const message = computed(() => {
  if (type === "success") return "Thank you for your purchase. Your order has been completed.";
  if (type === "failure") return "Oops!Something went wrong with our payment. Please try again.";
  if (type === "cancel") return "Your order has been cancelled";
})

onMounted(() => {
  setTimeout(() => router.push("/dashboard"), 2000)
})
</script>

<template>
  <div class="payment-result">
    <h1>{{ title }}</h1>
    <p>{{ message }}</p>
  </div>
</template>

<style scoped>
.payment-result {
  text-align: center;
  margin-top: 50px;
}
</style>