interface CartItem{
    id: number
    quantity: number
    post: {
        id: number
        title: string
        price: number
        paddle_price_id: string
    }
}

interface CheckoutPayload {
    items: {
        post_id: number
        quantity: number
    }[]
}

interface PaddlePricePayload {
    priceId: string
    quantity: number
}

interface User {
    id: number
    name: string
    email: string
}

interface LoginPayload {
    email: string
    password: string
}

interface RegisterPayload {
    email: string
    name: string
    password: string
    password_confirmation: string
}

interface ChatMessage {
    role: 'user' | 'assistant'
    content: string
    timestamp?: string
}

interface Post {
    id: number
    title: string
    content: string
    price?: number
    stripe_price_id?: string
    user_id?: number
    category?: string
    stock?: number
}
interface UserProfile {
    id: number
    name: string
    email: string
}

interface ResetPasswordPayload {
    email: string
    token: string
    newPassword: string
    newPasswordConfirmation: string
}

interface ChangePasswordPayload {
    currentPassword:string
    newPassword:string
    newPasswordConfirmation:string
}

interface Profile {
    id?: number
    name: string
    email: string
    avatar?: File | null
}