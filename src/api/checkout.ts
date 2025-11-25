import http from "./http.ts";

export const createCheckout = async (payload: CheckoutPayload) => {
    const res = await http.post('/checkout', payload);
    return res.data as {
        checkout_url: string
        order_id: number
    }
}