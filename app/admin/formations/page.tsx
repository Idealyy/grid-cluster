"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2, Loader2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"

import { formationService } from "@/services/formationsService"
import { mentionService } from "@/services/mentionService"
import type { Formation } from "@/types/formations"
import type { Mention } from "@/types/mention"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

export default function AdminFormationsPage() {
  const { toast } = useToast()

  const [formations, setFormations] = useState<Formation[]>([])
  const [mentions, setMentions] = useState<Mention[]>([])

  const [isLoading, setIsLoading] = useState(true)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const [searchTerm, setSearchTerm] = useState("")
  const [mentionFilter, setMentionFilter] = useState<string>("all")
  const [levelFilter, setLevelFilter] = useState<string>("all")

  // ===============================
  // FETCH MENTIONS
  // ===============================
  const fetchMentions = async () => {
    try {
      const res = await mentionService.getAllMentions()
      const data = Array.isArray(res.mentions) ? res.mentions : []
      setMentions(data)
    } catch (error) {
      console.error("Erreur lors du chargement des mentions:", error)
    }
  }

  // ===============================
  // FETCH FORMATIONS
  // ===============================
  const fetchFormations = async () => {
    try {
      setIsLoading(true)

      const params: Record<string, string | number> = {}
      if (searchTerm) params.search = searchTerm
      if (mentionFilter && mentionFilter !== "all") params.mention_id = Number(mentionFilter)
      if (levelFilter && levelFilter !== "all") params.niveau = levelFilter

      const res = await formationService.getAllFormations(params)

      // ✅ Assure que formations est toujours un tableau
      const data = Array.isArray(res.formations) ? res.formations : []
      setFormations(data)
      setHasSearched(true)

    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de charger les formations",
        variant: "destructive",
      })
      setHasSearched(true)
    } finally {
      setIsLoading(false)
    }
  }

  // ===============================
  // EFFECTS
  // ===============================
  useEffect(() => {
    fetchMentions()
  }, [])

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchFormations()
    }, 500)
    return () => clearTimeout(delay)
  }, [searchTerm, mentionFilter, levelFilter])

  // ===============================
  // DELETE FORMATION
  // ===============================
  const handleDelete = async () => {
    if (!deleteId) return
    setIsDeleting(true)

    try {
      await formationService.deleteFormation(deleteId)
      toast({
        title: "Succès",
        description: "Formation supprimée avec succès",
      })
      setFormations(prev => prev.filter(f => f.id !== deleteId))
      setDeleteId(null)
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de supprimer la formation",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  // ===============================
  // RENDER
  // ===============================
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
              <Link href="/admin">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Link>
            </Button>
            <h1 className="text-2xl font-bold text-eni-900">Gestion des Formations</h1>
          </div>

          <Button asChild variant="secondary" className="bg-white text-eni-900">
            <Link href="/admin/formations/new">
              <Plus className="mr-2 h-4 w-4" />
              Nouvelle formation
            </Link>
          </Button>
        </div>
      </section>

      {/* CONTENT */}
      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des formations</CardTitle>
              <CardDescription>Gérez vos formations académiques</CardDescription>

              {/* FILTERS */}
              <div className="flex flex-col md:flex-row gap-3 pt-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher une formation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* Mention filter */}
                <Select value={mentionFilter} onValueChange={setMentionFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrer par Mention" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    {mentions.map(m => (
                      <SelectItem key={m.id} value={String(m.id)}>
                        {m.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Level filter */}
                <Select value={levelFilter} onValueChange={setLevelFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filtrer par Niveau" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="Licence">Licence</SelectItem>
                    <SelectItem value="Master">Master</SelectItem>
                    <SelectItem value="Doctorat">Doctorat</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>

            {/* TABLE */}
            <CardContent>
              {isLoading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-eni-500" />
                </div>
              ) : formations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Aucun résultat trouvé
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Mention</TableHead>
                      <TableHead>Niveau</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {formations.map(f => (
                      <TableRow key={f.id}>
                        <TableCell className="font-medium">{f.nom}</TableCell>
                        <TableCell>{f.mention_name || "-"}</TableCell>
                        <TableCell>{f.niveau || "-"}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/admin/formations/${f.id}`}>
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-destructive"
                              onClick={() => setDeleteId(f.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* DELETE ALERT */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer la formation ?</AlertDialogTitle>
            <AlertDialogDescription>Cette action est irréversible.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground"
            >
              {isDeleting ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}