import Checkout from "../components/Checkout.vue";
import PaymentResult from "../components/PaymentResult.vue";
import Cart from "../components/Cart.vue";
export default [
    {
        path: "/cart",
        name: "Cart",
        component: Cart,
        meta: {requiresAuth: true},
    },
    {
        path: "/checkout",
        name: "Checkout",
        component: Checkout,
        meta: {requiresAuth: true},
    },
    {
        path: "/payment/result",
        name: "Payment Result",
        component: PaymentResult,
        meta: {requiresAuth: true},
    },

]