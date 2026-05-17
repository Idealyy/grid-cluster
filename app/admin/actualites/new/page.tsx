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
import { actualiteService } from "@/services/actualiteService"
import { imageService } from "@/services/imageServices"

export default function NewActualitePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    titre: "",
    contenu: "",
    date_publication: new Date().toISOString().split("T")[0],
    image_url: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      let image_id: number | undefined

      if (imageFile) {
        const uploadRes = await imageService.uploadImage(imageFile)
        if (uploadRes) {
          if ((uploadRes as any).image && (uploadRes as any).image.id) image_id = (uploadRes as any).image.id
          else if ((uploadRes as any).id) image_id = (uploadRes as any).id
          else if ((uploadRes as any).image_id) image_id = (uploadRes as any).image_id
        }
      }

      const payload: any = {
        titre: formData.titre,
        description: formData.contenu,
      }

      if (image_id) payload.image_id = image_id
      else if (formData.image_url) payload.image_url = formData.image_url

      await actualiteService.createActualite(payload)
      router.push("/admin/actualites")
    } catch (err: any) {
      console.error("Create actualite failed", err)
      setError(err?.message || "Erreur durant la création de l'actualité")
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0]
    if (f) setImageFile(f)
    else setImageFile(null)
  }

  const handleClearImage = () => {
    setImageFile(null)
    const fileInput = document.getElementById('image_file') as HTMLInputElement
    if (fileInput) fileInput.value = ''
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
              <Link href="/admin/actualites">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Nouvelle Actualité</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Créer une actualité</CardTitle>
              <CardDescription>
                Remplissez les informations ci-dessous pour créer une nouvelle actualité
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="titre">Titre</Label>
                  <Input
                    id="titre"
                    name="titre"
                    placeholder="Titre de l'actualité"
                    value={formData.titre}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="image_file">Image (fichier)</Label>
                  <Input id="image_file" name="image_file" type="file" accept="image/*" onChange={handleFileChange} />
                  {imageFile && (
                    <div className="mt-2 relative w-fit">
                      <img
                        src={URL.createObjectURL(imageFile)}
                        alt="Aperçu"
                        className="w-32 h-32 object-cover rounded-lg border"
                      />
                      <button
                        type="button"
                        onClick={handleClearImage}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        title="Supprimer la sélection"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contenu">Description</Label>
                  <Textarea
                    id="contenu"
                    name="contenu"
                    placeholder="Contenu de l'actualité..."
                    rows={10}
                    value={formData.contenu}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && <div className="text-sm text-red-600">{error}</div>}
                <div className="flex gap-3">
                  <Button type="submit" className="flex-1 bg-blue-400 text-white" disabled={loading}>
                    <Save className="mr-2 h-4 w-4" />
                    {loading ? "En cours..." : "Créer l'actualité"}
                  </Button>
                  <Button type="button" variant="outline" className="bg-red-400 text-white border-0 hover:bg-red-500 hover:text-white" asChild>
                    <Link href="/admin/actualites">Annuler</Link>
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
