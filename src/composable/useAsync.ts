export async function useAsync<T>(
    fn: (...args: any[]) => Promise<T>,
    state: { loading: { value: boolean }; error: { value: string | null } },
    ...args: any[]
): Promise<T> {
    const { loading, error } = state

    loading.value = true
    error.value = null

    try {
        return await fn(...args)
    } catch (err: unknown) {
        if (err instanceof Error) {
            error.value = (err as any).response?.data?.message || err.message
        } else {
            error.value = 'Unknown error'
        }
        throw err
    } finally {
        loading.value = false
    }
}
