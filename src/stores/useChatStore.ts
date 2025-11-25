import {defineStore} from "pinia";
import {ref} from "vue";
import {useAsync} from "../composable/useAsync.ts";
import * as api from "../api/chat"
export const useChatStore = defineStore('chat', () => {
    const messages = ref<ChatMessage[]>([])
    const loading = ref<boolean>(false)
    const error = ref<string|null>('')

    const sendMessage = (message:string) => {
        return useAsync(async () => {
            messages.value.push({role: 'user', content: message, timestamp: new Date().toISOString()})
            const res = await api.sendMessage({message})
            messages.value.push({role: 'assistant', content: res.reply, timestamp: new Date().toISOString()})
        }, {loading, error})
    }

    return {
        messages,
        loading,
        error,
        sendMessage,
    }
})