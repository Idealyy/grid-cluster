import api from "@/api/axiosInstance";
import type { Admin } from "@/types/admin";

interface LoginResponse {
    message?: string
    token: string
    admin: Admin
}

interface AboutResponse {
    admin: Admin
}

export const authService = {
    async login(email: string, password: string): Promise<LoginResponse> {
        const response = await api.post("/auth/login", { email, password });
        return response.data;
    },
    async about(): Promise<AboutResponse> {
        const response = await api.post("/auth/me");
        return response.data;
    }
}