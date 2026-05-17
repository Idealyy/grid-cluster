"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { Badge } from "@/components/ui/badge"

import { parcoursService } from "@/services/parcoursService"
import { mentionService } from "@/services/mentionService"
import { teacherService } from "@/services/teacherService"

import type { Teacher } from "@/types/teacher"
import type { Mention } from "@/types/mention"

export default function EditParcoursPage() {
  const params = useParams()
  const id = params.id as string

  const router = useRouter()
  const { toast } = useToast()

  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [mentions, setMentions] = useState<Mention[]>([])

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    niveau: "",
    responsable_id: "",
    mention_id: "",
  })

  const [competences, setCompetences] = useState<string[]>([])
  const [competenceInput, setCompetenceInput] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        const [teachersRes, mentionsRes, parcoursRes] = await Promise.all([
          teacherService.getAllTeachers(),
          mentionService.getAllMentions(),
          parcoursService.getParcoursById(Number(id)),
        ])

        setTeachers(teachersRes.teachers)
        setMentions(mentionsRes.mentions)

        setFormData({
          name: parcoursRes.parcours.name,
          description: parcoursRes.parcours.description || "",
          niveau: parcoursRes.parcours.niveau || "",
          responsable_id: parcoursRes.parcours.responsable_id
            ? String(parcoursRes.parcours.responsable_id)
            : "",
          mention_id: parcoursRes.parcours.mention_id
            ? String(parcoursRes.parcours.mention_id)
            : "",
        })

        // Parse competences from string to array
        if (parcoursRes.parcours.competences) {
          const competencesArray = parcoursRes.parcours.competences
            .split(";")
            .filter((c: string) => c.trim() !== "")
          setCompetences(competencesArray)
        }
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: error.response?.data?.message || "Impossible de charger le parcours",
          variant: "destructive",
        })
        router.push("/admin/parcours")
      } finally {
        setIsLoading(false)
      }
    }

    load()
  }, [id, router, toast])

  const handleAddCompetence = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const value = competenceInput.trim()

      if (value === "") {
        toast({
          title: "Attention",
          description: "La compétence ne peut pas être vide",
          variant: "destructive",
        })
        return
      }

      if (competences.length >= 6) {
        toast({
          title: "Limite atteinte",
          description: "Vous pouvez ajouter maximum 6 compétences",
          variant: "destructive",
        })
        return
      }

      if (competences.includes(value)) {
        toast({
          title: "Attention",
          description: "Cette compétence existe déjà",
          variant: "destructive",
        })
        return
      }

      setCompetences([...competences, value])
      setCompetenceInput("")
    }
  }

  const handleRemoveCompetence = (index: number) => {
    setCompetences(competences.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const payload = {
        name: formData.name,
        description: formData.description || null,
        niveau: formData.niveau || null,
        responsable_id: formData.responsable_id ? Number(formData.responsable_id) : null,
        mention_id: formData.mention_id ? Number(formData.mention_id) : null,
        competences: competences.length > 0 ? competences.join(";") : null,
      }

      const response = await parcoursService.updateParcours(Number(id), payload)

      toast({
        title: "Succès",
        description: response.message || "Parcours mis à jour avec succès",
      })

      router.push("/admin/parcours")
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
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  if (isLoading) return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/parcours"><ArrowLeft className="mr-2 h-4 w-4"/>Retour</Link>
            </Button>
            <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier le parcours</h1>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardContent className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-eni-500"/>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/parcours"><ArrowLeft className="mr-2 h-4 w-4"/>Retour</Link>
            </Button>
            <h1 className="text-2xl font-bold tracking-tight text-eni-900">Modifier le parcours</h1>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Modifier le parcours</CardTitle>
              <CardDescription>Modifiez les informations du parcours</CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Nom */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nom *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    placeholder="Ex: Informatique"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Décrivez le parcours..."
                    rows={4}
                  />
                </div>

                {/* Niveau */}
                <div className="space-y-2">
                  <Label>Niveau</Label>
                  <Select
                    value={formData.niveau || "none"}
                    onValueChange={value => setFormData(prev => ({ ...prev, niveau: value === "none" ? "" : value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun</SelectItem>
                      <SelectItem value="L1">L1</SelectItem>
                      <SelectItem value="L2">L2</SelectItem>
                      <SelectItem value="L3">L3</SelectItem>
                      <SelectItem value="M1">M1</SelectItem>
                      <SelectItem value="M2">M2</SelectItem>
                      <SelectItem value="Doctorat">Doctorat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Compétences */}
                <div className="space-y-2">
                  <Label htmlFor="competences">
                    Compétences ({competences.length}/6)
                  </Label>
                  <Input
                    id="competences"
                    value={competenceInput}
                    onChange={(e) => setCompetenceInput(e.target.value)}
                    onKeyDown={handleAddCompetence}
                    disabled={isSubmitting || competences.length >= 6}
                    placeholder="Tapez une compétence et appuyez sur Entrée..."
                  />
                  <p className="text-sm text-muted-foreground">
                    Appuyez sur Entrée pour ajouter une compétence (maximum 6)
                  </p>
                  
                  {/* Badges des compétences */}
                  {competences.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {competences.map((comp, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1 text-sm flex items-center gap-2"
                        >
                          {comp}
                          <button
                            type="button"
                            onClick={() => handleRemoveCompetence(index)}
                            disabled={isSubmitting}
                            className="hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Mention */}
                <div className="space-y-2">
                  <Label>Mention *</Label>
                  <Select
                    value={formData.mention_id || "none"}
                    onValueChange={value => setFormData(prev => ({ ...prev, mention_id: value === "none" ? "" : value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez une mention" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucune</SelectItem>
                      {mentions.map(m => (
                        <SelectItem key={m.id} value={String(m.id)}>{m.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Responsable */}
                <div className="space-y-2">
                  <Label>Responsable (optionnel)</Label>
                  <Select
                    value={formData.responsable_id || "none"}
                    onValueChange={value => setFormData(prev => ({ ...prev, responsable_id: value === "none" ? "" : value }))}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un responsable" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun responsable</SelectItem>
                      {teachers.map(t => (
                        <SelectItem key={t.id} value={String(t.id)}>{t.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button type="submit" className="flex-1" disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Save className="mr-2 h-4 w-4"/>}
                    {isSubmitting ? "Enregistrement..." : "Enregistrer"}
                  </Button>
                  <Button variant="outline" asChild disabled={isSubmitting}>
                    <Link href="/admin/parcours">Annuler</Link>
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