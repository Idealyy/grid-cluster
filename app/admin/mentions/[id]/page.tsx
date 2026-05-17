"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mentionService } from "@/services/mentionService"
import { teacherService } from "@/services/teacherService"
import { useToast } from "@/hooks/use-toast"
import type { Teacher } from "@/types/teacher"

export default function EditMentionPage() {
  const params = useParams()
  const id = params.id as string

  const router = useRouter()
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(true)

  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    niveau: "",
    responsable_id: "",
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teachersRes, mentionRes] = await Promise.all([
          teacherService.getAllTeachers(),
          mentionService.getMentionById(Number(id)),
        ])

        setTeachers(teachersRes.teachers)

        setFormData({
          nom: mentionRes.mention.name,
          description: mentionRes.mention.description || "",
          niveau: mentionRes.mention.niveau || "",
          responsable_id: mentionRes.mention.responsable_id
            ? String(mentionRes.mention.responsable_id)
            : "",
        })
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: error.response?.data?.message || "Impossible de charger les données",
          variant: "destructive",
        })
        router.push("/admin/mentions")
      } finally {
        setIsLoading(false)
        setIsLoadingTeachers(false)
      }
    }

    fetchData()
  }, [id, router, toast])


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const payload = {
        name: formData.nom,
        description: formData.description || null,
        niveau: formData.niveau || null,
        responsable_id: formData.responsable_id
          ? Number(formData.responsable_id)
          : null,
      }

      const response = await mentionService.updateMention(Number(id), payload)

      toast({
        title: "Succès",
        description: response.message || "Mention mise à jour avec succès",
      })

      router.push("/admin/mentions")
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Erreur lors de la mise à jour",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleResponsableChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      responsable_id: value === "none" ? "" : value,
    }))
  }


  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <Button asChild variant="secondary" size="sm">
                <Link href="/admin/mentions">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Link>
              </Button>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier la Mention</h1>
            </div>
          </div>
        </section>

        <section className="flex-1 py-8">
          <div className="container mx-auto px-4 max-w-3xl">
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-eni-500" />
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    )
  }


  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/mentions">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier la Mention</h1>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier la mention</CardTitle>
              <CardDescription>Modifiez les informations de la mention</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">

                <div className="space-y-2">
                  <Label htmlFor="nom">Nom de la mention *</Label>
                  <Input
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    placeholder="Ex : Génie Logiciel"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Décrivez la mention..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Niveau</Label>
                  <Select
                    value={formData.niveau || "none"}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, niveau: value === "none" ? "" : value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun</SelectItem>
                      <SelectItem value="Licence">Licence</SelectItem>
                      <SelectItem value="Master">Master</SelectItem>
                      <SelectItem value="Doctorat">Doctorat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Responsable (optionnel)</Label>
                  <Select
                    value={formData.responsable_id || "none"}
                    onValueChange={handleResponsableChange}
                    disabled={isSubmitting || isLoadingTeachers}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un responsable" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="none">Aucun responsable</SelectItem>
                      {teachers.map((t) => (
                        <SelectItem key={t.id} value={String(t.id)}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="mr-2 h-4 w-4" />
                    )}
                    {isSubmitting ? "Enregistrement..." : "Enregistrer"}
                  </Button>

                  <Button variant="outline" asChild disabled={isSubmitting}>
                    <Link href="/admin/mentions">Annuler</Link>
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