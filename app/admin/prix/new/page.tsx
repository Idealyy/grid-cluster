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

export default function NewPrixPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    laureat: "",
    annee: new Date().getFullYear(),
    categorie: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Create prix:", formData)
    alert("Prix créé avec succès !")
    router.push("/admin/prix")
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
              <Link href="/admin/prix">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Nouveau Prix</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Créer un prix</CardTitle>
              <CardDescription>Remplissez les informations du nouveau prix</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="titre">Titre du prix</Label>
                  <Input id="titre" name="titre" value={formData.titre} onChange={handleChange} required />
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

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="laureat">Lauréat</Label>
                    <Input id="laureat" name="laureat" value={formData.laureat} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="annee">Année</Label>
                    <Input
                      id="annee"
                      name="annee"
                      type="number"
                      value={formData.annee}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="categorie">Catégorie</Label>
                    <Input id="categorie" name="categorie" value={formData.categorie} onChange={handleChange} />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1">
                    <Save className="mr-2 h-4 w-4" />
                    Créer le prix
                  </Button>
                  <Button type="button" variant="outline" asChild>
                    <Link href="/admin/prix">Annuler</Link>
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
