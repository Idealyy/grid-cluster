"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Teacher } from "@/types/teacher"
import { teacherService } from "@/services/teacherService"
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


export default function AdminEnseignantsPage() {
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const [teachers, setTeachers] = useState<Teacher[]>([])
  useEffect(() => {
    const fetchTeachers = async () => {
      const peoples = (await teacherService.getAllTeachers()).teachers
      setTeachers(peoples)
    }
    fetchTeachers()
  }, [])

  const handleDelete = async (id: number) => {
    try {
      setIsDeleting(true)
      await teacherService.deleteTeacher(id)
      setTeachers(teachers.filter(teacher => teacher.id !== id))
    } catch (err) {
      console.error("Failed to delete actualite", err)
    } finally {
      setIsDeleting(false)
      setDeleteId(null)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <AlertDialog open={deleteId !== null} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer cette Enseignant ? Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting} className="border-0 hover:bg-red-300" >Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="border-0 hover:bg-blue-500 bg-blue-400"
              disabled={isDeleting}
              onClick={() => deleteId && handleDelete(deleteId)}
            >
              {isDeleting ? "Suppression..." : "Supprimer"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Enseignants</h1>
              </div>
            </div>
            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/enseignants/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouvel enseignant
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des enseignants</CardTitle>
              <CardDescription>Gérez tous les profils des enseignants</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Biographie</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teachers.map((enseignant) => (
                    <TableRow key={enseignant.id}>
                      <TableCell className="font-medium">{enseignant.name}</TableCell>
                      <TableCell>{enseignant.email}</TableCell>
                      <TableCell>{enseignant.grades}</TableCell>
                      <TableCell>{enseignant.biography.substring(0, 100)}...</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button asChild variant="outline" size="sm" className="hover:bg-yellow-300 border-0">
                            <Link href={`/admin/enseignants/${enseignant.id}`}>
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" className="hover:bg-red-400 border-0 cursor-pointer"
                            onClick={() => setDeleteId(enseignant.id)}
                            disabled={isDeleting}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
