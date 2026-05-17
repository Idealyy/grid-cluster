"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Image as ImageIcon, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { actualiteService } from "@/services/actualiteService"
import { imageService } from "@/services/imageServices"
import api from "@/api/axiosInstance"

export default function EditActualitePage() {
  const router = useRouter()
  const params = useParams() as { id?: string }
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [currentImage, setCurrentImage] = useState<number | null>(null)

  useEffect(() => {
    const loadActualite = async () => {
      if (!params?.id) {
        setError("ID de l'actualité introuvable dans l'URL")
        setLoading(false)
        return
      }

      const id = parseInt(params.id, 10)
      try {
        const data = await actualiteService.getActualiteById(id)
        
        if (data.actu) {
          setFormData({
            titre: data.actu.titre,
            description: data.actu.description,
          })

          setCurrentImage(data.actu.image_id)
        }
      } catch (err) {
        console.error("Failed to load actualite", err)
        setError("Impossible de charger l'actualité")
      } finally {
        setLoading(false)
      }
    }
    loadActualite()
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

      await actualiteService.updateActualite(id, {
        ...formData,
        image_id: imageId
      })

      router.push("/admin/actualites")
    } catch (err) {
      console.error("Failed to update actualite", err)
      setError("Impossible de mettre à jour l'actualité")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0])
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/actualites">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier l'Actualité</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier l'actualité</CardTitle>
              <CardDescription>Modifiez les informations de l'actualité</CardDescription>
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
                  <div className="space-y-2">
                    <Label htmlFor="titre">Titre</Label>
                    <Input id="titre" name="titre" value={formData.titre} onChange={handleChange} required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      name="description"
                      rows={10}
                      value={formData.description}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="image">Image</Label>
                    {currentImage && (
                      <div className="mb-4">
                        <img
                          src={`${api.defaults.baseURL}/images/${currentImage}/download/`}
                          alt="Current"
                          className="max-w-[200px] h-auto rounded"
                        />
                      </div>
                    )}
                    <Input
                      id="image"
                      name="image"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="cursor-pointer"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" className="flex-1 text-white bg-blue-400 border-0" disabled={loading}>
                      {loading && (
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      )}
                      {loading ? "Enregistrement..." : "Enregistrer"}
                    </Button>
                    <Button type="button" variant="outline" className="flex-1 border-0 bg-red-400 hover:bg-red-500 text-white hover:text-white " asChild disabled={loading}>
                      <Link href="/admin/actualites">Annuler</Link>
                    </Button>
                  </div>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
