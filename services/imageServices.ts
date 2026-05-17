import api from "@/api/axiosInstance";
import type { Image } from "@/types/image";

interface UploadImageResponse {
    message: string,
    image: Image,
}


export const imageService = {
    async uploadImage(file: File): Promise<UploadImageResponse> {
        const formData = new FormData();
        formData.append("image", file);

        const response = await api.post("/images/upload", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });

        return response.data;
    },
    async getAllImages(): Promise<Image[]> {
        const response = await api.get("/images/");
        return response.data.images;
    },
    async getImageById(imageId: string): Promise<Image> {
        const response = await api.get(`/images/${imageId}`);
        return response.data.image;
    },
    async downloadImage(imageId: string| number): Promise<Blob> {
        const response = await api.get(`/images/${imageId}/download/`, {
            responseType: "blob",
        });
        return response.data;
    },
    async deleteImage(imageId: string): Promise<void> {
        await api.delete(`/images/${imageId}`);
    },

    //mbola tsy azoko 
    async updateImageMetadata(imageId: string, metadata: Partial<Image>): Promise<Image> {
        const response = await api.patch(`/images/${imageId}`, metadata);
        return response.data.image;
    }
}
