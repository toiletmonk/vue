import {defineStore} from "pinia";
import {ref} from "vue";
import {useAsync} from "../composable/useAsync.ts";
import * as api from "../api/posts"

export const usePostsStore = defineStore('posts', () => {
    const items = ref<Post[]>([])
    const loading = ref<boolean>(false)
    const error = ref<string|null>(null)

    const currentPage = ref<number>(1)
    const lastPage = ref<number>(1)
    const total = ref<number>(0)

    const search = ref<string>('')
    const category = ref<string>('')

    const postById = (postId: number) => items.value.find(p => p.id === postId)

    const fetchPosts = async (params = {}) => {
        return useAsync(async () => {
            const res = await api.fetchPosts(params)
            if (Array.isArray(res)) {
                items.value = res
                currentPage.value = 1
                lastPage.value = 1
                total.value = res.length
            } else {
                items.value = res.data || []
                currentPage.value = res.meta?.current_page || 1
                lastPage.value = res.meta?.last_page || 1
                total.value = res.meta?.total || res.data.length
            }
        }, {loading, error})
    }

    const fetchPost = async (postId: number) => {
        return useAsync(async () => {
            items.value = await api.fetchPost(postId)
        }, {loading, error})
    }

    const createPost = async (payload: Partial<Post>) => {
        return useAsync(async () => {
            const res = await api.createPost(payload)
            items.value.push(res)
        }, {loading, error})
    }

    const updatePost = async (postId:number, payload: Partial<Post>) => {
        return useAsync(async () => {
            const res = await api.updatePost(postId, payload)
            const index = items.value.findIndex(p => p.id === postId)
            if (index !== -1) {
                items.value[index] = res
            } else {
                items.value.push(res)
            }
        }, {loading, error})
    }

    const removePost = async (postId:number) => {
        return useAsync(async () => {
            if (!confirm('Are you sure you want to delete this post?')) return
            await api.deletePost(postId)
            items.value = items.value.filter(p => p.id !== postId)
        }, {loading, error})
    }

    return {
        items,
        loading,
        error,
        currentPage,
        lastPage,
        total,
        search,
        category,
        postById,
        fetchPosts,
        createPost,
        updatePost,
        removePost,
        fetchPost
    }
})