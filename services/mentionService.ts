import api from "@/api/axiosInstance";
import type { Mention } from "@/types/mention";

interface MentionsResponse {
    total: number;
    mentions: Mention[];
}

interface MentionByResponsableResponse {
    teacher: {
        id: number;
        name: string;
        email: string;
    };
    total: number;
    mentions: Mention[];
}

export interface MentionPayload {
    name: string;
    description?: string | null;
    niveau?: string | null;
    responsable_id?: number | null;
}

export const mentionService = {
    async getAllMentions(params?: { 
        responsable_id?: number; 
        niveau?: string;
        search?: string;
    }): Promise<MentionsResponse> {
        const response = await api.get("/mentions/", { params });
        return response.data;
    },

    async getMentionById(id: number): Promise<{ mention: Mention }> {
        const response = await api.get(`/mentions/${id}`);
        return response.data;
    },

    async getMentionsByResponsable(teacherId: number): Promise<MentionByResponsableResponse> {
        const response = await api.get(`/mentions/teacher/${teacherId}`);
        return response.data;
    },

    async createMention(data: MentionPayload): Promise<{ message: string; mentionId: number }> {
        const response = await api.post("/mentions/", data);
        return response.data;
    },

    async updateMention(id: number, data: Partial<MentionPayload>): Promise<{ message: string }> {
        const response = await api.put(`/mentions/${id}`, data);
        return response.data;
    },

    async deleteMention(id: number): Promise<{ message: string }> {
        const response = await api.delete(`/mentions/${id}`);
        return response.data;
    },
};