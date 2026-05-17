export interface Actualite {
    id: number,
    image_id: number,
    titre: string,
    description: string,
    created_at: Date,
    updated_at: Date,
    filename: string,
    original_name: string,
    file_path: string,
    mime_type: string
}