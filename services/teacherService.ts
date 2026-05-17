import api from "@/api/axiosInstance";
import type { sexe, Teacher } from "@/types/teacher";

interface TeachersResponse {
    total: number,
    teachers : Teacher[]
}
export interface TeacherPayload {
    name: string,
    grades: string,
    biography: string,
    sexe : sexe | null
    email: string
    image_id: number | null
}

export const teacherService = {
    async getAllTeachers(): Promise<TeachersResponse> {
        const response = await api.get("/teachers/")
        return response.data
    },
    async getTeacherById(id: number) : Promise<{teacher: Teacher}>{
        const response = await api.get(`/teachers/${id}`)
        return response.data
    },
    async createTeacher(data: TeacherPayload) : Promise<{message:string, teacherId:number}>{
        const response = await api.post('/teachers/', data)
        return response.data
    },
    async updateTeacher(id: number, data: TeacherPayload): Promise<{message:string}>{
        const response = await api.put(`/teachers/${id}`,data)
        return response.data
    },
    async deleteTeacher(id:number): Promise<void>{
        await api.delete(`teachers/${id}`)
    },
    async deleteTeacherImage(id:number): Promise<void>{
        await api.delete(`teachers/${id}/image`)
    }
}