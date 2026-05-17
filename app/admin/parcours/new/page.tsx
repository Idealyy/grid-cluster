"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { teacherService } from "@/services/teacherService"
import { mentionService } from "@/services/mentionService"
import { parcoursService } from "@/services/parcoursService"
import type { Teacher } from "@/types/teacher"
import type { Mention } from "@/types/mention"
import { useToast } from "@/hooks/use-toast"

export default function NewParcoursPage() {
  const router = useRouter()
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    niveau: "",
    responsable_id: "",
    mention_id: "",
  })

  const [competences, setCompetences] = useState<string[]>([])
  const [competenceInput, setCompetenceInput] = useState("")

  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [mentions, setMentions] = useState<Mention[]>([])
  const [loadingTeachers, setLoadingTeachers] = useState(true)
  const [loadingMentions, setLoadingMentions] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Récupérer les enseignants
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setLoadingTeachers(true)
        const { teachers } = await teacherService.getAllTeachers()
        setTeachers(teachers)
      } catch (error: any) {
        toast({ title: "Erreur", description: "Impossible de charger les enseignants", variant: "destructive" })
      } finally {
        setLoadingTeachers(false)
      }
    }
    fetchTeachers()
  }, [toast])

  // Récupérer les mentions
  useEffect(() => {
    const fetchMentions = async () => {
      try {
        setLoadingMentions(true)
        const { mentions: data } = await mentionService.getAllMentions()
        setMentions(data)
      } catch (error: any) {
        toast({ title: "Erreur", description: "Impossible de charger les mentions", variant: "destructive" })
      } finally {
        setLoadingMentions(false)
      }
    }
    fetchMentions()
  }, [toast])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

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
    setSubmitting(true)

    try {
      const payload = {
        name: formData.name,
        description: formData.description || null,
        niveau: formData.niveau || null,
        responsable_id: formData.responsable_id ? Number(formData.responsable_id) : null,
        mention_id: formData.mention_id ? Number(formData.mention_id) : null,
        competences: competences.length > 0 ? competences.join(";") : null,
      }

      const response = await parcoursService.createParcours(payload)

      toast({ title: "Succès", description: response.message || "Parcours créé avec succès" })
      router.push("/admin/parcours")
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error?.response?.data?.message || "Impossible de créer le parcours",
        variant: "destructive",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4 flex items-center gap-4">
          <Button asChild variant="secondary" size="sm">
            <Link href="/admin/parcours">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour
            </Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight text-eni-900">Nouveau Parcours</h1>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Créer un parcours</CardTitle>
              <CardDescription>Remplissez les informations du nouveau parcours</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nom */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nom du parcours *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={submitting}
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
                    disabled={submitting}
                    placeholder="Décrivez le parcours..."
                    rows={4}
                  />
                </div>

                {/* Niveau */}
                <div className="space-y-2">
                  <Label>Niveau</Label>
                  <Select
                    value={formData.niveau || "none"}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, niveau: value === "none" ? "" : value }))}
                    disabled={submitting}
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
                    disabled={submitting || competences.length >= 6}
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
                            disabled={submitting}
                            className="hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Mention */}
                  <div className="space-y-2">
                    <Label htmlFor="mention_id">Mention</Label>
                    <Select
                      value={formData.mention_id || "none"}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, mention_id: value === "none" ? "" : value }))}
                      disabled={submitting || loadingMentions}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={loadingMentions ? "Chargement..." : "Sélectionner une mention"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Aucune mention</SelectItem>
                        {mentions.map((mention) => (
                          <SelectItem key={mention.id} value={String(mention.id)}>
                            {mention.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Responsable */}
                  <div className="space-y-2">
                    <Label htmlFor="responsable_id">Responsable</Label>
                    <Select
                      value={formData.responsable_id || "none"}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, responsable_id: value === "none" ? "" : value }))}
                      disabled={submitting || loadingTeachers}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={loadingTeachers ? "Chargement..." : "Sélectionner un responsable"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Aucun responsable</SelectItem>
                        {teachers.map((teacher) => (
                          <SelectItem key={teacher.id} value={String(teacher.id)}>
                            {teacher.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="submit" className="flex-1" disabled={submitting}>
                    {submitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    {submitting ? "Création..." : "Créer le parcours"}
                  </Button>
                  <Button type="button" variant="outline" asChild disabled={submitting}>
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