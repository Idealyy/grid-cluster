"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TeacherPayload, teacherService } from "@/services/teacherService"
import { imageService } from "@/services/imageServices"
import api from "@/api/axiosInstance"

export default function NewEnseignantPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [formData, setFormData] = useState<TeacherPayload>({
    name: "",
    email: "",
    grades: "",
    sexe: null,
    biography: "",
    image_id: null,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      let imageId: number | null = null

      if (selectedImage) {
        const imageResponse = await imageService.uploadImage(selectedImage)
        imageId = imageResponse.image.id
      }

      await teacherService.createTeacher({
        ...formData,
        image_id: imageId,
      })

      router.push("/admin/enseignants")
    } catch (err) {
      console.error("Failed to create enseignant", err)
      setError("Impossible de créer l'enseignant")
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
    const fileInput = document.getElementById('image') as HTMLInputElement
    if (fileInput) fileInput.value = ''
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm" className="text-eni-900 bg-white">
              <Link href="/admin/enseignants">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Nouvel Enseignant</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Créer un enseignant</CardTitle>
              <CardDescription>Remplissez les informations du nouvel enseignant</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nom <span className="text-gray-400">"Pr. John Doe"</span></Label>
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
                  <Label htmlFor="image">Photo</Label>
                  <Input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} />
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
                  <Label htmlFor="biography">Biographie</Label>
                  <Textarea id="biography" name="biography" rows={5} value={formData.biography} onChange={handleChange} />
                </div>

                <div className="flex gap-3">
                  <Button type="submit" disabled={loading} className="flex-1 border-0 bg-blue-400 text-white hover:bg-blue-500">
                    <Save className="mr-2 h-4 w-4" />
                    {loading ? "Création en cours..." : "Créer l'enseignant"}
                  </Button>
                  <Button type="button" variant="outline" className="hover:bg-red-300 border-0" asChild>
                    <Link href="/admin/enseignants">Annuler</Link>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
