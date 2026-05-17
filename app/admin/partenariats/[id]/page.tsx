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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EditPartenariatPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nom_entreprise: "",
    description: "",
    logo_url: "",
    site_web: "",
    type_partenariat: "",
  })

  useEffect(() => {
    setFormData({
      nom_entreprise: "Google",
      description: "Partenariat pour la formation en cloud computing et IA",
      logo_url: "/google-logo.png",
      site_web: "https://google.com",
      type_partenariat: "academique",
    })
  }, [params.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Update partenariat:", params.id, formData)
    alert("Partenariat mis à jour avec succès !")
    router.push("/admin/partenariats")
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
              <Link href="/admin/partenariats">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier le Partenariat</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier le partenariat</CardTitle>
              <CardDescription>Modifiez les informations du partenariat</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nom_entreprise">Nom de l'entreprise</Label>
                  <Input
                    id="nom_entreprise"
                    name="nom_entreprise"
                    value={formData.nom_entreprise}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    rows={5}
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="logo_url">URL du logo</Label>
                    <Input id="logo_url" name="logo_url" type="url" value={formData.logo_url} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="site_web">Site web</Label>
                    <Input id="site_web" name="site_web" type="url" value={formData.site_web} onChange={handleChange} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type_partenariat">Type de partenariat</Label>
                  <Select
                    value={formData.type_partenariat}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, type_partenariat: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="academique">Académique</SelectItem>
                      <SelectItem value="stage">Stage</SelectItem>
                      <SelectItem value="emploi">Emploi</SelectItem>
                      <SelectItem value="recherche">Recherche</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1">
                    <Save className="mr-2 h-4 w-4" />
                    Enregistrer
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/admin/partenariats">Annuler</Link>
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
