import http from "./http.ts";
export async function sendMessage({ message }: { message: string }) {
    try {
        const response = await http.post("/chat", { message });
        return response.data;
    } catch (error) {
        console.error("Chat API error:", error);
    }
}