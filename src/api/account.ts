import http from './http.ts'

export const fetchProfile = async () => {
    const res = await http.get<UserProfile>('/account/profile')
    return res.data
}

export const updateProfile = async (profile: Partial<UserProfile>): Promise<UserProfile> => {
    const formData = new FormData()
    Object.entries(profile).forEach(([key, value]) => {
        if (value !== undefined) formData.append(key, String(value))
    })

    const res = await http.post('/account/profile', formData)
    return res.data
}