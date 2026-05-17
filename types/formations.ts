import { Mention } from './mention';
import { Parcours } from './parcours';

export interface Formation {
  id: number;
  nom: string;
  niveau: string;
  mention_id: number | null;
  duree: string | null;
  prerequis: string | null;
  debouches: string | null;
  parcours_ids: number[]; // correspond à JSON.parse(parcours_ids)
  modalites: string | null;
  enLigne: boolean;
  created_at: string;
  updated_at: string | null;

  // Champs de la mention (depuis JOIN)
  mention_name?: string;
  mention_niveau?: string;
  mention_description?: string; // ✅ AJOUTÉ
  mention_responsable?: string;

  // Relations
  mention?: Mention;       // si join mention
  parcours?: Parcours[];   // si join parcours
}