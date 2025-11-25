import {defineStore} from "pinia";
import {computed, ref} from "vue";
import * as api from "../api/cart"
import {useAsync} from "../composable/useAsync.ts";

export const useCartStore = defineStore('cart', () => {
    const items = ref<CartItem[]>([])
    const loading = ref<boolean>(false)
    const error = ref<string|null>(null)

    const totalQuantity = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
    const totalAmount = computed(() => items.value.reduce((sum, item) => sum + item.quantity * (item.post?.price || 0), 0))

    const postById = (postId:number) => items.value.find(p => p.id === postId)

    const loadCart = () => {
        return useAsync(async () => {
            items.value = await api.getCartItems()
        }, {loading, error})
    }

    const addItem = (postId:number, quantity:number) => {
        return useAsync(async () => {
            const res = await api.addToCart(postId, quantity)
            const post = postById(postId)
            if (post) {
                post.quantity += quantity
            } else {
                items.value.push(res)
            }
        }, {loading, error})
    }

    const removeItem = (postId:number, quantity:number) => {
        return useAsync(async () => {
            const post = postById(postId)
            if (!post) return
            await api.removeFromCart(postId, quantity)
            post.quantity -= quantity
            if (post.quantity <= 0) {
                items.value = items.value.filter(p => p.id !== postId)
            }
        }, {loading, error})
    }

    const clearCart = () => {
        return useAsync(async () => {
            await api.clearCart()
            items.value = []
        }, {loading, error})
    }

    return {
        items,
        loading,
        error,
        postById,
        totalAmount,
        totalQuantity,
        addItem,
        removeItem,
        clearCart,
        loadCart
    }
}, {persist:true})