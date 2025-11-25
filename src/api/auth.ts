import http from "./http.ts";

export const loginRequest = async (payload: LoginPayload) => {
    const res = await http.post('/auth/login', payload)
    return res.data
}

export const logoutRequest = async () => {
    const res = await http.post('/auth/logout')
    return res.data
}

export const registerRequest = async (payload: RegisterPayload) => {
    const res =  await http.post('/auth/register', payload)
    return res.data
}

export const forgotPassword = async (email: string) => {
    const res = await http.post('/auth/forgot-password', {email})
    return res.data
}

export const resetPassword = async ({token, email, newPassword, newPasswordConfirmation}: ResetPasswordPayload) => {
    const res = await http.post('/auth/password-reset', {token, email, newPassword, newPasswordConfirmation})
    return res.data
}

export const changePassword = async ({currentPassword, newPassword, newPasswordConfirmation}: ChangePasswordPayload) => {
    const res = await http.put('/auth/change-password', {currentPassword, newPassword, newPasswordConfirmation})
    return res.data
}

export const oauthRedirect = (provider: string) => {
    window.location.href = `/oauth/redirect/${provider}`;
};
export const oauthCallback = async (provider: string, code: string) => {
    const res = await http.get(`/oauth/callback/${provider}`, {
        params: {code}
    });
    return res.data.token;
}