import http from './http.ts'

export const fetchPosts = async (params: Record<string, any> = {}) => {
    const res = await http.get('/posts', {params})
    return res.data
}
export const fetchPost = async (postId: number) => {
    const res = await http.get(`/posts/${postId}`)
    return res.data
}
export const createPost = async (payload: Partial<Post>) => {
    const res = await http.post('/posts', payload)
    return res.data
}
export const updatePost = async (postId: number, payload: Partial<Post>) => {
    const res = await http.put(`/posts/${postId}`, payload)
    return res.data
}
export const deletePost = async (postId: number) => {
    const res = await http.delete(`/posts/${postId}`)
    return res.data
}