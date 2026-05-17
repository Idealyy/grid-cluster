"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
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
import api from "@/api/axiosInstance"
import { actualiteService } from "@/services/actualiteService"
import type { Actualite } from "@/types/actualite"

export default function AdminActualitesPage() {
  const [actualites, setActualites] = useState<Actualite[]>([])
  const [total, setTotal] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [imageModalUrl, setImageModalUrl] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const data = await actualiteService.getAllActualites()
        if (!mounted) return
        setTotal(data.total ?? data?.actus?.length ?? 0)
        setActualites(data.actus ?? [])
      } catch (err) {
        console.error("Failed to load actualites", err)
        if (!mounted) return
        setError("Impossible de charger les actualités")
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const handleDelete = async (id: number) => {
    try {
      setIsDeleting(true)
      await actualiteService.deleteActualite(id)
      setActualites(actualites.filter(actu => actu.id !== id))
      setTotal((prev) => prev ? prev - 1 : 0)
    } catch (err) {
      console.error("Failed to delete actualite", err)
      setError("Impossible de supprimer l'actualité")
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Image viewer modal */}
      {imageModalUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70" onClick={() => setImageModalUrl(null)}>
          <div className="max-w-4xl max-h-[90vh] p-4">
            <button
              onClick={(e) => { e.stopPropagation(); setImageModalUrl(null) }}
              className="absolute top-6 right-6 z-60 bg-white/70 rounded-full p-2"
            >
              ✕
            </button>
            <img
              src={imageModalUrl}
              alt="preview"
              className="max-h-[80vh] w-auto mx-auto rounded shadow-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}

      {/* Delete confirmation modal */}
      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer cette actualité ? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting} className="border-0 hover:bg-red-300" >Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="border-0 hover:bg-blue-500 bg-blue-400 text-white"
              disabled={isDeleting}
              onClick={() => deleteId && handleDelete(deleteId)}
            >
              {isDeleting ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Header */}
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
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Actualités</h1>
              </div>
            </div>
            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/actualites/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle actualité
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des actualités</CardTitle>
              <CardDescription>Gérez toutes les actualités publiées sur le site</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="p-6 text-center">Chargement des actualités…</div>
              ) : error ? (
                <div className="p-6 text-center text-red-600">{error}</div>
              ) : (
                <>
                  <div className="px-6 pt-4">Total: {total ?? 0}</div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead>Titre</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Date de création</TableHead>
                        <TableHead>Date de mise à jour</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {actualites.map((actualite) => (
                        <TableRow className=" border-gray-200" key={actualite.id}>
                          <TableCell>
                            {actualite.image_id ? (
                              <img
                                src={`${api.defaults.baseURL}/images/${actualite.image_id}/download/`}
                                alt={actualite.original_name || actualite.filename || 'image'}
                                className="h-12 w-20 object-cover rounded cursor-pointer"
                                onClick={() => setImageModalUrl(`${api.defaults.baseURL}/images/${actualite.image_id}/download/`)}
                              />
                            ) : (
                              <div className="h-12 w-20 bg-gray-100 flex items-center justify-center text-xs text-gray-400">No image</div>
                            )}
                          </TableCell>
                          <TableCell className="font-medium">{actualite.titre}</TableCell>
                          <TableCell className="font-medium">{actualite.description.substring(0, 100)}...</TableCell>
                          <TableCell>{new Date(actualite.created_at).toLocaleDateString("fr-FR")}</TableCell>
                          <TableCell>{actualite.updated_at ? new Date(actualite.updated_at).toLocaleDateString("fr-FR") : '-'}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button asChild variant="outline" className="hover:bg-yellow-200 border-0" size="sm">
                                <Link href={`/admin/actualites/${actualite.id}`}>
                                  <Pencil className="h-4 w-4" />
                                </Link>
                              </Button>
                              <Button
                                variant="outline"
                                className="hover:bg-red-300 border-0"
                                size="sm"
                                onClick={() => setDeleteId(actualite.id)}
                                disabled={isDeleting}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
