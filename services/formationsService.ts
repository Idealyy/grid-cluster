import api from "@/api/axiosInstance";
import type { Formation } from "@/types/formations";

export interface FormationResponse {
  total?: number;
  formations: Formation[];
}

export interface FormationPayload {
  nom: string;
  niveau: string;
  mention_id?: number | null;
  duree?: string | null;
  prerequis?: string | null;
  debouches?: string | null;
  parcours_ids?: number[];
  modalites?: string | null;
  enLigne?: boolean;
}

// URL de base pour les appels serveur
const SERVER_API_URL = process.env.BACKEND_URL
  || process.env.NEXT_PUBLIC_API_URL;

if (!SERVER_API_URL) {
  throw new Error("BACKEND_URL or NEXT_PUBLIC_API_URL environment variable is required");
}

export const formationService = {
  // Récupérer toutes les formations avec filtres possibles
  async getAllFormations(params?: {
    niveau?: string;
    mention_id?: number;
    enLigne?: boolean;
    search?: string;
  }): Promise<FormationResponse> {
    const response = await api.get("/formations/", { params });
    return response.data;
  },

  // Récupérer une formation par ID - UTILISE FETCH pour Server Components
  async getFormationById(id: number): Promise<{ formation: Formation }> {
    // Détecte si on est côté serveur
    const isServer = typeof window === 'undefined';
    
    if (isServer) {
      // Côté serveur : utilise fetch avec l'URL complète
      const response = await fetch(`${SERVER_API_URL}/formations/${id}`, {
        cache: 'no-store', // Désactive le cache Next.js
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } else {
      // Côté client : utilise axios normalement
      const response = await api.get(`/formations/${id}`);
      return response.data;
    }
  },

  // Créer une formation
  async createFormation(data: FormationPayload): Promise<{ message: string; formationId: number }> {
    const response = await api.post("/formations/", data);
    return response.data;
  },

  // Mettre à jour une formation
  async updateFormation(id: number, data: Partial<FormationPayload>): Promise<{ message: string }> {
    const response = await api.put(`/formations/${id}`, data);
    return response.data;
  },

  // Supprimer une formation
  async deleteFormation(id: number): Promise<void> {
    await api.delete(`/formations/${id}`);
  },
};
