"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Loader2, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TeacherPayload, teacherService } from "@/services/teacherService"
import { Teacher } from "@/types/teacher"
import { imageService } from "@/services/imageServices"
import { actualiteService } from "@/services/actualiteService"
import api from "@/api/axiosInstance"

export default function EditEnseignantPage() {
  const router = useRouter()
  const params = useParams() as { id?: string }

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [currentImage, setCurrentImage] = useState<number | null>(null)
  const [formData, setFormData] = useState<TeacherPayload>({
    name: "",
    email: "",
    grades: "",
    biography: "",
    sexe: null,
    image_id: null,
  })

  useEffect(() => {
    const loadEnseignant = async () => {
      if (!params?.id) {
        setError("ID de l'enseignant introuvable dans l'URL")
        setLoading(false)
        return
      }

      const id = parseInt(params.id, 10)
      try {
        const data = await teacherService.getTeacherById(id)
        if (data.teacher) {
          setFormData({
            name: data.teacher.name,
            email: data.teacher.email,
            grades: data.teacher.grades,
            biography: data.teacher.biography,
            sexe: data.teacher.sexe,
            image_id: data.teacher.image_id || null,
          })
          setCurrentImage(data.teacher.image_id || null)
        }

      } catch (error) {
        setError("Erreur lors du chargement des données de l'enseignant")
      } finally {
        setLoading(false)
      }
    }

    loadEnseignant()
  }, [params?.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!params?.id) {
        setError("ID de l'actualité introuvable dans l'URL")
        setLoading(false)
        return
      }
      const id = parseInt(params.id, 10)
      let imageId = currentImage

      if (selectedImage) {
        const imageResponse = await imageService.uploadImage(selectedImage)
        imageId = imageResponse.image.id
      }

      await teacherService.updateTeacher(id, {
        ...formData,
        image_id: imageId
      })

      router.push("/admin/enseignants")
    } catch (err) {
      console.error("Failed to update enseignant", err)
      setError("Impossible de mettre à jour l'enseignant")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0])
    }
  }

  const handleClearImageSelection = () => {
    setSelectedImage(null)
    // Reset the file input
    const fileInput = document.getElementById('image') as HTMLInputElement
    if (fileInput) fileInput.value = ''
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
              <Link href="/admin/enseignants">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier l'Enseignant</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier l'enseignant</CardTitle>
              <CardDescription>Modifiez les informations de l'enseignant</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="p-6 text-center">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                  <p className="mt-2">Chargement...</p>
                </div>
              ) : error ? (
                <div className="p-6 text-center text-red-600">{error}</div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grades">Grade</Label>
                    <Input id="grades" name="grades" value={formData.grades} onChange={handleChange} required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">

                    <div className="space-y-2">
                      <Label htmlFor="sexe">Sexe</Label>
                      <Select
                        value={formData.sexe || ''}
                        onValueChange={(value) => setFormData((prev) => ({ ...prev, sexe: value as TeacherPayload["sexe"] }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Choisir le sexe" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="homme">Homme</SelectItem>
                          <SelectItem value="femme">Femme</SelectItem>
                          <SelectItem value="autre">Autre</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Image upload + preview */}
                  <div className="space-y-2">
                    <Label htmlFor="image">Photo</Label>
                    <Input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} />
                    {currentImage && (
                      <div className="mt-2 relative w-fit">
                        <img
                          src={`${api.defaults.baseURL}/images/${currentImage}/download/`}
                          alt="Photo actuelle"
                          className="w-32 h-32 object-cover rounded-lg border"
                        />
                      </div>
                    )}
                    {selectedImage && (
                      <div className="mt-2 relative w-fit">
                        <img
                          src={URL.createObjectURL(selectedImage)}
                          alt="Aperçu"
                          className="w-32 h-32 object-cover rounded-lg border"
                        />
                        <button
                          type="button"
                          onClick={handleClearImageSelection}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                          title="Supprimer la sélection"
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="biography">Biographie</Label>
                    <Textarea id="biography" name="biography" rows={5} value={formData.biography} onChange={handleChange} />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1">
                      <Save className="mr-2 h-4 w-4" />
                      Enregistrer
                    </Button>
                    <Button type="button" variant="outline" asChild>
                      <Link href="/admin/enseignants">Annuler</Link>
                    </Button>
                  </div>
                </form>)}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
