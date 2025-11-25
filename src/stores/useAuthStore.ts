import {defineStore} from "pinia";
import {ref, computed} from "vue";
import {useAsync} from "../composable/useAsync.ts";
import * as api from '../api/auth'
import router from "../index.ts";

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(null)
    const token = ref<string|null>(null)
    const loading = ref<boolean>(false)
    const error = ref<string|null>(null)

    const isAuthenticated = computed(() => !!(user.value && token.value))

    const reset = () => {
        user.value = null
        token.value = null
        loading.value = false
        error.value = null
    }

    const login = (payload: LoginPayload) => {
        return useAsync(async () => {
            const res = await api.loginRequest(payload)
            console.log('Login response:', res)
            user.value = res.user
            token.value = res.token
            console.log('Store after login:', user.value, token.value)
            return user.value
        }, {loading, error})
    }

    const register = (payload: RegisterPayload) => {
        return useAsync(async () => {
            const res = await api.registerRequest(payload)
            user.value = res.user
            token.value = res.token
            return user.value
        }, {loading, error})
    }

    const logout = () => {
        return useAsync(async () => {
            await api.logoutRequest()
            reset()
            await router.push('/login')
        }, {loading, error})
    }

    const changePassword = (payload: ChangePasswordPayload) => {
        return useAsync(async () => {
            const res = await api.changePassword(payload)
            return res.data
        }, {loading, error})
    }

    const forgotPassword = (email:string) => {
        return useAsync(async () => {
            const res = await api.forgotPassword(email)
            return res.message
        }, {loading, error})
    }

    const resetPassword = (payload: ResetPasswordPayload) => {
        return useAsync(async () => {
            const res = await api.resetPassword(payload)
            return res.message
        }, {loading, error})
    }

    const oauthLogin = (provider:string, code:string) => {
        return useAsync(async () => {
            const res = await api.oauthCallback(provider, code)
            user.value = res.data
            token.value = res.token
        }, {loading, error})
    }

    return {
        user,
        token,
        loading,
        error,
        isAuthenticated,
        login,
        register,
        logout,
        changePassword,
        forgotPassword,
        resetPassword,
        reset,
        oauthLogin,
    }
},
    {persist:true})