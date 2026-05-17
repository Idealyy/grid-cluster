"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2, Loader2, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { parcoursService } from "@/services/parcoursService"
import type { Parcours } from "@/types/parcours"
import { useToast } from "@/hooks/use-toast"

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

export default function AdminParcoursPage() {
  const { toast } = useToast()

  const [parcours, setParcours] = useState<Parcours[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const fetchParcours = async () => {
    try {
      setIsLoading(true)

      const params = searchTerm ? { search: searchTerm } : undefined

      const { parcours: data } = await parcoursService.getAllParcours(params)

      setParcours(data)
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de charger les parcours",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchParcours()
  }, [])

  useEffect(() => {
    const delay = setTimeout(fetchParcours, 500)
    return () => clearTimeout(delay)
  }, [searchTerm])

  const handleDelete = async () => {
    if (!deleteId) return

    setIsDeleting(true)
    try {
      await parcoursService.deleteParcours(deleteId)
      toast({
        title: "Succès",
        description: "Parcours supprimé avec succès",
      })
      setParcours((prev) => prev.filter((p) => p.id !== deleteId))
      setDeleteId(null)
    } catch (error: any) {
      toast({
        title: "Erreur",
        description: error.response?.data?.message || "Impossible de supprimer le parcours",
        variant: "destructive",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <section className="bg-gradient-to-br from-eni-500 to-secondary py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="secondary" size="sm" className="bg-white text-eni-900">
                <Link href="/admin">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Retour
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Parcours</h1>
              </div>
            </div>

            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/parcours/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau parcours
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des parcours</CardTitle>
              <CardDescription>Gérez tous les parcours académiques</CardDescription>

              <div className="pt-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher un parcours..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-eni-500" />
                </div>
              ) : parcours.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {searchTerm ? "Aucun parcours trouvé" : "Aucun parcours disponible"}
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Mention</TableHead>
                      <TableHead>Responsable</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {parcours.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.name}</TableCell>

                        <TableCell>
                          {p.mention_name || <span className="text-muted-foreground italic">Non assigné</span>}
                        </TableCell>

                        <TableCell>
                          {p.responsable_name || <span className="text-muted-foreground italic">Non assigné</span>}
                        </TableCell>

                        <TableCell>
                          {p.responsable_email || <span className="text-muted-foreground italic">-</span>}
                        </TableCell>

                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button asChild variant="outline" size="sm">
                              <Link href={`/admin/parcours/${p.id}`}>
                                <Pencil className="h-4 w-4" />
                              </Link>
                            </Button>

                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setDeleteId(p.id)}
                              className="text-destructive hover:text-destructive"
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

      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer ce parcours ? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Suppression...
                </>
              ) : (
                "Supprimer"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
