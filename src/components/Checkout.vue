<script setup lang="ts">
import { useCartStore } from '../stores/useCartStore.ts'
import {useRouter} from "vue-router";
import {ref} from "vue";
import {useAuthStore} from "../stores/useAuthStore.ts";
import {initializePaddle, type Paddle} from "@paddle/paddle-js";
import * as http from "../api/checkout"

const cart = useCartStore()
const auth = useAuthStore()
const router = useRouter()

const loading = ref<boolean>(false)
const error = ref<string | null>(null)

let paddle: Paddle | null = null

const initPaddle = async (): Promise<Paddle> => {
  if (!paddle) {
    paddle = (await initializePaddle({
      environment: import.meta.env.VITE_PADDLE_ENV || "sandbox",
      token: import.meta.env.VITE_PADDLE_CLIENT_TOKEN,
    })) as Paddle
  }
  return paddle
}

const handleCheckout = async () => {
  loading.value = true
  error.value = null

  try {
    if (!cart.items.length) {
      error.value = "Cart is empty"
      return
    }

    if (!auth.user) {
      error.value = "User not logged in"
      return
    }

    const backendPayload: CheckoutPayload = {
      items: cart.items.map(i => ({
        post_id: i.post.id,
        quantity: i.quantity
      }))
    }

    const { order_id, checkout_url } = await http.createCheckout(backendPayload)
    console.log(order_id, checkout_url)

    const paddleItems: PaddlePricePayload[] = cart.items.map(i => ({
      priceId: i.post.paddle_price_id,
      quantity: i.quantity
    }))

    const paddleInstance = await initPaddle()

    paddleInstance.Checkout.open({
      items: paddleItems,
      customer: {email: auth.user.email},
      settings: {displayMode: "overlay", theme: "dark"},
    })

    await cart.clearCart()
    alert("Payment completed successfully")
    await router.push("/payment/result")
  } catch (err: unknown) {
    if (err instanceof Error) error.value = err.message
    else error.value = String(err)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="relative min-h-screen flex items-center justify-center text-gray-200 p-6 z-20">

    <!-- Background video -->
    <video autoplay muted loop playsinline
           class="absolute inset-0 w-full h-full object-cover opacity-40 -z-10">
      <source src="/bg4.mp4" type="video/mp4" />
    </video>

    <!-- Checkout Glass Card -->
    <div class="w-full max-w-xl checkout-glass p-10 rounded-3xl border border-white/10 shadow-2xl backdrop-blur-md">

      <h1 class="text-3xl font-semibold text-center mb-6 text-gray-100">
        Secure Checkout
      </h1>

      <!-- Error -->
      <div v-if="error"
           class="bg-red-500/20 text-red-300 p-3 rounded-lg mb-4 border border-red-400/20">
        {{ error }}
      </div>

      <!-- Cart Summary -->
      <div class="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
        <h2 class="text-xl font-semibold mb-3">Your Items</h2>

        <div v-if="cart.items.length">
          <div v-for="item in cart.items" :key="item.id" class="flex justify-between py-2 border-b border-white/10">
            <span>{{ item.post.title }} (x{{ item.quantity }})</span>
            <span>${{ Number(item.post.price).toFixed(2) }}</span>
          </div>
        </div>

        <p v-else class="text-gray-400 text-center py-4">No items in your cart.</p>

        <div class="flex justify-between mt-4 text-lg font-semibold">
          <span>Total:</span>
          <span>${{ cart.totalAmount.toFixed(2) }}</span>
        </div>
      </div>

      <!-- Pay Button -->
      <button
          :disabled="loading || !cart.items.length"
          @click="handleCheckout"
          class="checkout-btn w-full py-3 rounded-xl mt-4 bg-blue-600 hover:bg-blue-500 transition text-white font-semibold disabled:bg-gray-600 disabled:opacity-40">
        <span v-if="loading">Processing...</span>
        <span v-else>Pay Now</span>
      </button>

    </div>

  </div>
</template>

<style scoped>

</style>