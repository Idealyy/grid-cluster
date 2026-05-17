import api from "@/api/axiosInstance";
import type { Parcours } from "@/types/parcours";

export interface ParcoursResponse {
    total: number;
    parcours: Parcours[];
}

export interface ParcoursPayload {
    name: string;
    description?: string | null;
    niveau?: string | null;
    competences?: string | null;
    responsable_id?: number | null;
    mention_id?: number | null;
}

export const parcoursService = {
    // Récupérer tous les parcours (avec filtres possibles)
    async getAllParcours(params?: {
        responsable_id?: number;
        mention_id?: number;
        niveau?: string;
        search?: string;
    }): Promise<ParcoursResponse> {
        const response = await api.get("/parcours/", { params });
        return response.data;
    },

    // Récupérer un parcours par ID
    async getParcoursById(id: number): Promise<{ parcours: Parcours }> {
        const response = await api.get(`/parcours/${id}`);
        return response.data;
    },

    // Récupérer tous les parcours d'un responsable
    async getParcoursByResponsable(teacherId: number): Promise<{
        teacher: { id: number; name: string; email: string };
        total: number;
        parcours: Parcours[];
    }> {
        const response = await api.get(`/parcours/teacher/${teacherId}`);
        return response.data;
    },

    // Récupérer tous les parcours d'une mention
    async getParcoursByMention(mentionId: number): Promise<{
        mention: { id: number; name: string };
        total: number;
        parcours: Parcours[];
    }> {
        const response = await api.get(`/parcours/mention/${mentionId}`);
        return response.data;
    },

    // Créer un parcours
    async createParcours(data: ParcoursPayload): Promise<{ message: string; parcoursId: number }> {
        const response = await api.post("/parcours/", data);
        return response.data;
    },

    // Mettre à jour un parcours
    async updateParcours(id: number, data: Partial<ParcoursPayload>): Promise<{ message: string }> {
        const response = await api.put(`/parcours/${id}`, data);
        return response.data;
    },

    // Supprimer un parcours
    async deleteParcours(id: number): Promise<void> {
        await api.delete(`/parcours/${id}`);
    },
};