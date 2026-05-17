import api from "@/api/axiosInstance";
import type { Actualite } from "@/types/actualite";


interface ActualiteResponse {
    total: number,
    actus: Actualite[],
}
interface ActualitePayload {
    image_id: number | null,
    titre: string,
    description: string,
}
interface CreateActualiteResponse {
    message: string,
    actualite: number,
}
interface UpdateActualiteResponse {
    nouvActu: Actualite,
}

export const actualiteService = {
    async getAllActualites(): Promise<ActualiteResponse> {
        const response = await api.get("/actualite/");
        return response.data;
    },
    async getActualiteById(id: number|string): Promise<{actu: Actualite}> {
        const response = await api.get(`/actualite/${id}`);
        return response.data;
    },
    async createActualite(data: ActualitePayload): Promise<CreateActualiteResponse> {
        const response = await api.post("/actualite/", data);
        return response.data;
    },
    async updateActualite(id: number, data: ActualitePayload): Promise<UpdateActualiteResponse> {
        const response = await api.put(`/actualite/${id}`, data);
        return response.data;
    },
    async deleteActualite(id: number): Promise<void> {
        await api.delete(`/actualite/${id}`);
    },
    async deleteActualiteImage(id: number): Promise<void> {
        await api.delete(`/actualite/${id}/image`);
    },
    
}