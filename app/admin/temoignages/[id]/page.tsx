"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function EditTemoignagePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nom_complet: "",
    role: "",
    contenu: "",
    photo_url: "",
    entreprise: "",
    annee_promotion: 2022,
  })

  useEffect(() => {
    setFormData({
      nom_complet: "Rakoto Fidy",
      role: "Software Engineer",
      contenu: "L'ENI m'a donné les compétences nécessaires pour réussir dans l'industrie tech.",
      photo_url: "/professional-african-man-portrait.png",
      entreprise: "Google",
      annee_promotion: 2022,
    })
  }, [params.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Update temoignage:", params.id, formData)
    alert("Témoignage mis à jour avec succès !")
    router.push("/admin/temoignages")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/temoignages">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier le Témoignage</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier le témoignage</CardTitle>
              <CardDescription>Modifiez les informations du témoignage</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nom_complet">Nom complet</Label>
                  <Input
                    id="nom_complet"
                    name="nom_complet"
                    value={formData.nom_complet}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Rôle</Label>
                    <Input id="role" name="role" value={formData.role} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="entreprise">Entreprise</Label>
                    <Input id="entreprise" name="entreprise" value={formData.entreprise} onChange={handleChange} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contenu">Témoignage</Label>
                  <Textarea
                    id="contenu"
                    name="contenu"
                    rows={6}
                    value={formData.contenu}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="photo_url">URL de la photo</Label>
                    <Input
                      id="photo_url"
                      name="photo_url"
                      type="url"
                      value={formData.photo_url}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="annee_promotion">Année de promotion</Label>
                    <Input
                      id="annee_promotion"
                      name="annee_promotion"
                      type="number"
                      value={formData.annee_promotion}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1">
                    <Save className="mr-2 h-4 w-4" />
                    Enregistrer
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/admin/temoignages">Annuler</Link>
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
