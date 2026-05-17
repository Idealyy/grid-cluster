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

export default function EditClubPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    logo_url: "",
    president: "",
    email_contact: "",
  })

  useEffect(() => {
    setFormData({
      nom: "Club Dev",
      description: "Club de développement logiciel et programmation compétitive",
      logo_url: "/coding-developer-logo.jpg",
      president: "Rakoto Fidy",
      email_contact: "clubdev@eni.mg",
    })
  }, [params.id])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Update club:", params.id, formData)
    alert("Club mis à jour avec succès !")
    router.push("/admin/clubs")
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
              <Link href="/admin/clubs">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier le Club</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier le club</CardTitle>
              <CardDescription>Modifiez les informations du club</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom du club</Label>
                  <Input id="nom" name="nom" value={formData.nom} onChange={handleChange} required />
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

                <div className="space-y-2">
                  <Label htmlFor="logo_url">URL du logo</Label>
                  <Input id="logo_url" name="logo_url" type="url" value={formData.logo_url} onChange={handleChange} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="president">Président</Label>
                    <Input id="president" name="president" value={formData.president} onChange={handleChange} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email_contact">Email de contact</Label>
                    <Input
                      id="email_contact"
                      name="email_contact"
                      type="email"
                      value={formData.email_contact}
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
                    <Link href="/admin/clubs">Annuler</Link>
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
