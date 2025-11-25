import http from "./http.ts";

export const getCartItems = async () => {
    const res = await http.get(`/cart-items`)
    return res.data
}
export const addToCart = async (postId: number, quantity = 1) => {
    const res = await http.post(`/cart-items/add/`, { post_id: postId, quantity })
    return res.data
}
export const removeFromCart = async (postId: number, quantity: number) => {
    const res = await http.post(`/cart-items/remove`, {post_id: postId, quantity})
    return res.data;
};

export const clearCart = async () => {
    const res = await http.delete(`/cart-items/clear`);
    return res.data;
};