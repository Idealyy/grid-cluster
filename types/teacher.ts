export type sexe = 'homme' | 'femme' | 'autre'

export interface Teacher {
    id: number,
    name: string,
    email: string,
    biography: string,
    grades: string,
    sexe: sexe,
    created_at: Date,
    updated_at: Date,
    image_id: number,
    filename: string,
    original_name: string,
    file_path: string,
    mime_type: string
}