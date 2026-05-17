export interface Parcours {
    id: number;
    name: string;
    description?: string | null;
    niveau?: string | null;
    competences?: string | null;
    created_at: string;
    updated_at: string | null;
    responsable_id: number | null;
    responsable_name?: string | null;
    responsable_email?: string | null;
    mention_id: number | null;
    mention_name?: string | null;
}