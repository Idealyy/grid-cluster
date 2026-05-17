"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { ArrowLeft, Save, Loader2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { formationService } from "@/services/formationsService"
import { mentionService } from "@/services/mentionService"
import { parcoursService } from "@/services/parcoursService"
import { useToast } from "@/hooks/use-toast"
import type { Mention } from "@/types/mention"
import type { Parcours } from "@/types/parcours"

export default function EditFormationPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  
  const formationId = Number(params.id)
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [mentions, setMentions] = useState<Mention[]>([])
  const [parcours, setParcours] = useState<Parcours[]>([])
  const [isLoadingMentions, setIsLoadingMentions] = useState(true)
  const [isLoadingParcours, setIsLoadingParcours] = useState(true)
  
  const [formData, setFormData] = useState({
    nom: "",
    niveau: "",
    mention_id: "",
    duree: "",
    modalites: "",
    enLigne: false,
  })

  // État pour les parcours avec input dynamique
  const [selectedParcours, setSelectedParcours] = useState<number[]>([])
  const [parcoursSearchTerm, setParcoursSearchTerm] = useState("")
  
  const [prerequisList, setPrerequisList] = useState<string[]>([])
  const [prerequisInput, setPrerequisInput] = useState("")
  
  const [debouchesList, setDebouchesList] = useState<string[]>([])
  const [debouchesInput, setDebouchesInput] = useState("")

  // Mentions filtrées par niveau
  const filteredMentions = formData.niveau && formData.niveau !== "none"
    ? mentions.filter(m => m.niveau === formData.niveau)
    : mentions

  // Parcours filtrés par mention sélectionnée
  const availableParcours = formData.mention_id 
    ? parcours.filter(p => String(p.mention_id) === formData.mention_id)
    : parcours

  // Parcours filtrés pour la recherche (exclure déjà sélectionnés)
  const filteredParcoursForSearch = availableParcours.filter(p => 
    !selectedParcours.includes(p.id) &&
    p.name.toLowerCase().includes(parcoursSearchTerm.toLowerCase())
  )

  // Obtenir les détails des parcours sélectionnés
  const selectedParcoursDetails = parcours.filter(p => selectedParcours.includes(p.id))

  // Charger la formation existante
  useEffect(() => {
    const fetchFormation = async () => {
      try {
        setIsLoading(true)
        const res = await formationService.getFormationById(formationId)
        const formation = res.formation
        
        setFormData({
          nom: formation.nom || "",
          niveau: formation.niveau || "",
          mention_id: formation.mention_id ? String(formation.mention_id) : "",
          duree: formation.duree || "",
          modalites: formation.modalites || "",
          enLigne: formation.enLigne || false,
        })
        
        setSelectedParcours(formation.parcours_ids || [])
        
        // Parser les prérequis et débouchés depuis le format ";"
        if (formation.prerequis) {
          setPrerequisList(formation.prerequis.split(";").filter(Boolean))
        }
        if (formation.debouches) {
          setDebouchesList(formation.debouches.split(";").filter(Boolean))
        }
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: "Impossible de charger les données de la formation",
          variant: "destructive",
        })
        router.push("/admin/formations")
      } finally {
        setIsLoading(false)
      }
    }

    if (formationId) {
      fetchFormation()
    }
  }, [formationId, toast, router])

  // Charger les mentions
  useEffect(() => {
    const fetchMentions = async () => {
      try {
        setIsLoadingMentions(true)
        const res = await mentionService.getAllMentions()
        const data = Array.isArray(res.mentions) ? res.mentions : []
        setMentions(data)
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: "Impossible de charger la liste des mentions",
          variant: "destructive",
        })
      } finally {
        setIsLoadingMentions(false)
      }
    }

    fetchMentions()
  }, [toast])

  // Charger les parcours
  useEffect(() => {
    const fetchParcours = async () => {
      try {
        setIsLoadingParcours(true)
        const res = await parcoursService.getAllParcours()
        const data = Array.isArray(res.parcours) ? res.parcours : []
        setParcours(data)
      } catch (error: any) {
        toast({
          title: "Erreur",
          description: "Impossible de charger la liste des parcours",
          variant: "destructive",
        })
      } finally {
        setIsLoadingParcours(false)
      }
    }

    fetchParcours()
  }, [toast])

  // Gérer les changements dans les champs texte
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  // Gérer le changement de la mention
  const handleMentionChange = (value: string) => {
    const newMentionId = value === "none" ? "" : value
    
    setFormData((prev) => ({
      ...prev,
      mention_id: newMentionId,
    }))
    
    // Si on change de mention, garder seulement les parcours qui appartiennent à la nouvelle mention
    if (newMentionId) {
      const mentionParcoursIds = parcours
        .filter(p => String(p.mention_id) === newMentionId)
        .map(p => p.id)
      
      setSelectedParcours(prev => prev.filter(id => mentionParcoursIds.includes(id)))
    } else {
      setSelectedParcours([])
    }
    
    setParcoursSearchTerm("")
  }

  // Gérer le changement du niveau
  const handleNiveauChange = (value: string) => {
    setFormData((prev) => {
      const newNiveau = value === "none" ? "" : value
      
      return {
        ...prev,
        niveau: newNiveau,
        mention_id: "",
      }
    })
    
    setSelectedParcours([])
    setParcoursSearchTerm("")
  }

  // Gérer le changement de la checkbox enLigne
  const handleEnLigneChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, enLigne: checked }))
  }

  // Ajouter un parcours depuis la recherche
  const handleAddParcours = (parcoursId: number) => {
    if (!selectedParcours.includes(parcoursId)) {
      setSelectedParcours([...selectedParcours, parcoursId])
      setParcoursSearchTerm("")
    }
  }

  // Retirer un parcours
  const handleRemoveParcours = (parcoursId: number) => {
    setSelectedParcours(selectedParcours.filter(id => id !== parcoursId))
  }

  // Gérer la recherche de parcours avec Entrée
  const handleParcoursKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      
      if (filteredParcoursForSearch.length === 1) {
        handleAddParcours(filteredParcoursForSearch[0].id)
      } else if (filteredParcoursForSearch.length === 0 && parcoursSearchTerm) {
        toast({
          title: "Aucun résultat",
          description: "Aucun parcours trouvé avec ce nom",
          variant: "destructive",
        })
      }
    }
  }

  // Gérer l'ajout de prérequis
  const handleAddPrerequis = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const value = prerequisInput.trim()

      if (value === "") {
        toast({
          title: "Attention",
          description: "Le prérequis ne peut pas être vide",
          variant: "destructive",
        })
        return
      }

      if (prerequisList.includes(value)) {
        toast({
          title: "Attention",
          description: "Ce prérequis existe déjà",
          variant: "destructive",
        })
        return
      }

      setPrerequisList([...prerequisList, value])
      setPrerequisInput("")
    }
  }

  // Retirer un prérequis
  const handleRemovePrerequis = (index: number) => {
    setPrerequisList(prerequisList.filter((_, i) => i !== index))
  }

  // Gérer l'ajout de débouchés
  const handleAddDebouche = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      const value = debouchesInput.trim()

      if (value === "") {
        toast({
          title: "Attention",
          description: "Le débouché ne peut pas être vide",
          variant: "destructive",
        })
        return
      }

      if (debouchesList.includes(value)) {
        toast({
          title: "Attention",
          description: "Ce débouché existe déjà",
          variant: "destructive",
        })
        return
      }

      setDebouchesList([...debouchesList, value])
      setDebouchesInput("")
    }
  }

  // Retirer un débouché
  const handleRemoveDebouche = (index: number) => {
    setDebouchesList(debouchesList.filter((_, i) => i !== index))
  }

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!formData.nom.trim()) {
      toast({
        title: "Erreur",
        description: "Le nom de la formation est requis",
        variant: "destructive",
      })
      return
    }

    if (!formData.niveau) {
      toast({
        title: "Erreur",
        description: "Le niveau est requis",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const payload = {
        nom: formData.nom.trim(),
        niveau: formData.niveau,
        mention_id: formData.mention_id ? Number(formData.mention_id) : null,
        duree: formData.duree.trim() || null,
        prerequis: prerequisList.length > 0 ? prerequisList.join(";") : null,
        debouches: debouchesList.length > 0 ? debouchesList.join(";") : null,
        parcours_ids: selectedParcours.length > 0 ? selectedParcours : [],
        modalites: formData.modalites.trim() || null,
        enLigne: formData.enLigne,
      }

      const response = await formationService.updateFormation(formationId, payload)
      
      toast({
        title: "Succès",
        description: response.message || "Formation mise à jour avec succès !",
      })
      
      router.push("/admin/formations")
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Une erreur est survenue lors de la mise à jour",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // Afficher un loader pendant le chargement initial
  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen">
        <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4">
              <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
                <Link href="/admin/formations">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">
                  Modifier la Formation
                </h1>
              </div>
            </div>
          </div>
        </section>

        <section className="flex-1 py-8">
          <div className="container mx-auto px-4 max-w-3xl">
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>Chargement des données...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
              <Link href="/admin/formations">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-eni-900">
                Modifier la Formation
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
              <CardTitle>Modifier la formation</CardTitle>
              <CardDescription>
                Modifiez les informations de la formation
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Nom de la formation */}
                <div className="space-y-2">
                  <Label htmlFor="nom">
                    Nom de la formation <span className="text-red-500">*</span>
                  </Label>
                  <Input 
                    id="nom" 
                    name="nom" 
                    value={formData.nom} 
                    onChange={handleChange} 
                    required 
                    disabled={isSubmitting}
                    placeholder="Ex: Licence en Génie Logiciel"
                  />
                </div>

                {/* Niveau */}
                <div className="space-y-2">
                  <Label htmlFor="niveau">
                    Niveau <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={formData.niveau || "none"}
                    onValueChange={handleNiveauChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none" disabled>Sélectionnez un niveau</SelectItem>
                      <SelectItem value="Licence">Licence</SelectItem>
                      <SelectItem value="Master">Master</SelectItem>
                      <SelectItem value="Doctorat">Doctorat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Mention */}
                <div className="space-y-2">
                  <Label htmlFor="mention_id">Mention</Label>
                  <Select
                    value={formData.mention_id || "none"}
                    onValueChange={handleMentionChange}
                    disabled={isSubmitting || isLoadingMentions || !formData.niveau}
                  >
                    <SelectTrigger>
                      <SelectValue 
                        placeholder={
                          !formData.niveau
                            ? "Sélectionnez d'abord un niveau"
                            : isLoadingMentions 
                            ? "Chargement des mentions..." 
                            : "Sélectionnez une mention"
                        } 
                      />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Aucune mention</SelectItem>
                      {filteredMentions.map((mention) => (
                        <SelectItem key={mention.id} value={String(mention.id)}>
                          {mention.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">
                    {!formData.niveau 
                      ? "Sélectionnez un niveau pour voir les mentions disponibles"
                      : "Mention associée à cette formation (optionnel)"
                    }
                  </p>
                </div>

                {/* Durée */}
                <div className="space-y-2">
                  <Label htmlFor="duree">Durée</Label>
                  <Input 
                    id="duree" 
                    name="duree" 
                    value={formData.duree} 
                    onChange={handleChange} 
                    disabled={isSubmitting}
                    placeholder="Ex: 3 ans, 2 semestres, etc."
                  />
                  <p className="text-xs text-muted-foreground">
                    Durée de la formation (optionnel)
                  </p>
                </div>

                {/* Prérequis avec badges */}
                <div className="space-y-2">
                  <Label htmlFor="prerequis">
                    Prérequis ({prerequisList.length})
                  </Label>
                  <Input
                    id="prerequis"
                    value={prerequisInput}
                    onChange={(e) => setPrerequisInput(e.target.value)}
                    onKeyDown={handleAddPrerequis}
                    disabled={isSubmitting}
                    placeholder="Tapez un prérequis et appuyez sur Entrée..."
                  />
                  <p className="text-sm text-muted-foreground">
                    Appuyez sur Entrée pour ajouter un prérequis
                  </p>
                  
                  {/* Badges des prérequis */}
                  {prerequisList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {prerequisList.map((item, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1 text-sm flex items-center gap-2"
                        >
                          {item}
                          <button
                            type="button"
                            onClick={() => handleRemovePrerequis(index)}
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

                {/* Débouchés avec badges */}
                <div className="space-y-2">
                  <Label htmlFor="debouches">
                    Débouchés ({debouchesList.length})
                  </Label>
                  <Input
                    id="debouches"
                    value={debouchesInput}
                    onChange={(e) => setDebouchesInput(e.target.value)}
                    onKeyDown={handleAddDebouche}
                    disabled={isSubmitting}
                    placeholder="Tapez un débouché et appuyez sur Entrée..."
                  />
                  <p className="text-sm text-muted-foreground">
                    Appuyez sur Entrée pour ajouter un débouché professionnel
                  </p>
                  
                  {/* Badges des débouchés */}
                  {debouchesList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {debouchesList.map((item, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="px-3 py-1 text-sm flex items-center gap-2"
                        >
                          {item}
                          <button
                            type="button"
                            onClick={() => handleRemoveDebouche(index)}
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

                {/* Modalités */}
                <div className="space-y-2">
                  <Label htmlFor="modalites">Modalités</Label>
                  <Textarea
                    id="modalites"
                    name="modalites"
                    value={formData.modalites}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    placeholder="Décrivez les modalités d'enseignement..."
                    rows={3}
                    className="resize-none"
                  />
                </div>

                {/* Parcours avec recherche dynamique */}
                <div className="space-y-2">
                  <Label htmlFor="parcours">
                    Parcours ({selectedParcours.length})
                  </Label>
                  
                  {isLoadingParcours ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Chargement des parcours...
                    </div>
                  ) : !formData.mention_id ? (
                    <p className="text-sm text-muted-foreground">
                      Sélectionnez une mention pour ajouter des parcours
                    </p>
                  ) : (
                    <>
                      <div className="relative">
                        <Input
                          id="parcours"
                          value={parcoursSearchTerm}
                          onChange={(e) => setParcoursSearchTerm(e.target.value)}
                          onKeyDown={handleParcoursKeyDown}
                          disabled={isSubmitting}
                          placeholder="Recherchez un parcours et appuyez sur Entrée..."
                          className="pr-10"
                        />
                        
                        {/* Dropdown de suggestions */}
                        {parcoursSearchTerm && filteredParcoursForSearch.length > 0 && (
                          <div className="absolute z-10 w-full mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-auto">
                            {filteredParcoursForSearch.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => handleAddParcours(p.id)}
                                className="w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors"
                              >
                                <div className="font-medium">{p.name}</div>
                                {p.niveau && (
                                  <div className="text-xs text-muted-foreground">{p.niveau}</div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      
                      <p className="text-xs text-muted-foreground">
                        Tapez pour rechercher et appuyez sur Entrée pour ajouter un parcours
                      </p>
                      
                      {/* Badges des parcours sélectionnés */}
                      {selectedParcoursDetails.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {selectedParcoursDetails.map((p) => (
                            <Badge
                              key={p.id}
                              variant="secondary"
                              className="px-3 py-1 text-sm flex items-center gap-2"
                            >
                              {p.name}
                              {p.niveau && <span className="text-xs opacity-70">({p.niveau})</span>}
                              <button
                                type="button"
                                onClick={() => handleRemoveParcours(p.id)}
                                disabled={isSubmitting}
                                className="hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      )}
                      
                      {availableParcours.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                          Aucun parcours disponible pour cette mention
                        </p>
                      )}
                    </>
                  )}
                </div>

                {/* Formation en ligne */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="enLigne"
                    checked={formData.enLigne}
                    onCheckedChange={handleEnLigneChange}
                    disabled={isSubmitting}
                  />
                  <label
                    htmlFor="enLigne"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    Formation disponible en ligne
                  </label>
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
                        Mise à jour en cours...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Mettre à jour la formation
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    type="button" 
                    variant="outline" 
                    asChild 
                    disabled={isSubmitting}
                  >
                    <Link href="/admin/formations">Annuler</Link>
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