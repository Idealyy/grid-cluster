export interface Mention {
    id: number;
    name: string;
    description?: string | null;
    niveau?: string | null;
    responsable_id?: number | null;
    responsable_name?: string;
    responsable_email?: string;
    created_at?: string;
    updated_at?: string;
}