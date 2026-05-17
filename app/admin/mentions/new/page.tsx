"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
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

export default function NewMentionPage() {
  const router = useRouter()
  const { toast } = useToast()
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [teachers, setTeachers] = useState<Teacher[]>([])
  const [isLoadingTeachers, setIsLoadingTeachers] = useState(true)
  
  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    niveau: "",
    responsable_id: "",
  })

  // Charger la liste des enseignants
  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        setIsLoadingTeachers(true)
        const { teachers } = await teacherService.getAllTeachers()
        setTeachers(teachers)
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: "Impossible de charger la liste des enseignants",
          variant: "destructive",
        })
      } finally {
        setIsLoadingTeachers(false)
      }
    }

    fetchTeachers()
  }, [toast])

  // Gérer les changements dans les champs texte
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Gérer le changement du responsable
  const handleResponsableChange = (value: string) => {
    setFormData((prev) => ({ 
      ...prev, 
      responsable_id: value === "none" ? "" : value 
    }))
  }

  // Gérer le changement du niveau
  const handleNiveauChange = (value: string) => {
    setFormData((prev) => ({ 
      ...prev, 
      niveau: value === "none" ? "" : value 
    }))
  }

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const payload = {
        name: formData.nom,
        description: formData.description || null,
        niveau: formData.niveau || null,
        responsable_id: formData.responsable_id ? Number(formData.responsable_id) : null,
      }

      const response = await mentionService.createMention(payload)
      
      toast({
        title: "Succès",
        description: response.message || "Mention créée avec succès !",
      })
      
      router.push("/admin/mentions")
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Une erreur est survenue lors de la création",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm">
              <Link href="/admin/mentions">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">
                Nouvelle Mention
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="flex-1 py-8">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card>
            <CardHeader>
              <CardTitle>Créer une mention</CardTitle>
              <CardDescription>
                Remplissez les informations de la nouvelle mention
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Nom de la mention */}
                <div className="space-y-2">
                  <Label htmlFor="nom">
                    Nom de la mention <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="nom" 
                    name="nom" 
                    value={formData.nom} 
                    onChange={handleChange} 
                    required 
                    disabled={isSubmitting}
                    placeholder="Ex: Génie Logiciel"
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
                    placeholder="Décrivez la mention (objectifs, débouchés, etc.)..."
                    rows={5}
                    className="resize-none"
                  />
                  <p className="text-xs text-muted-foreground">
                    Décrivez brièvement la mention et ses objectifs
                  </p>
                </div>

                {/* Niveau */}
                <div className="space-y-2">
                  <Label htmlFor="niveau">Niveau</Label>
                  <Select
                    value={formData.niveau || "none"}
                    onValueChange={handleNiveauChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucun niveau</SelectItem>
                      <SelectItem value="Licence">Licence</SelectItem>
                      <SelectItem value="Master">Master</SelectItem>
                      <SelectItem value="Doctorat">Doctorat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Responsable */}
                <div className="space-y-2">
                  <Label htmlFor="responsable_id">Responsable</Label>
                  <Select
                    value={formData.responsable_id || "none"}
                    onValueChange={handleResponsableChange}
                    disabled={isSubmitting || isLoadingTeachers}
                  >
                    <SelectTrigger>
                      <SelectValue 
                        placeholder={
                          isLoadingTeachers 
                            ? "Chargement des enseignants..." 
                            : "Sélectionnez un responsable"
                        } 
                      />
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
                  <p className="text-xs text-muted-foreground">
                    Enseignant responsable de cette mention (optionnel)
                  </p>
                </div>

                {/* Boutons d'action */}
                <div className="flex gap-3 pt-4">
                  <Button 
                    type="submit" 
                    className="flex-1" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Création en cours...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Créer la mention
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    asChild 
                    disabled={isSubmitting}
                  >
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