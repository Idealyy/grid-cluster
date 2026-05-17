"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const mockClubs = [
  { id: 1, nom: "Club Dev", president: "Rakoto Fidy", email_contact: "clubdev@eni.mg" },
  { id: 2, nom: "Club IA", president: "Razafy Hery", email_contact: "clubia@eni.mg" },
  { id: 3, nom: "Club Cyber", president: "Andria Nivo", email_contact: "clubcyber@eni.mg" },
]

export default function AdminClubsPage() {
  const [clubs] = useState(mockClubs)

  const handleDelete = (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce club ?")) {
      console.log("[v0] Delete club:", id)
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
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Clubs</h1>
              </div>
            </div>
            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/clubs/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau club
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des clubs</CardTitle>
              <CardDescription>Gérez tous les clubs étudiants</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Président</TableHead>
                    <TableHead>Email de contact</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {clubs.map((club) => (
                    <TableRow key={club.id}>
                      <TableCell className="font-medium">{club.nom}</TableCell>
                      <TableCell>{club.president}</TableCell>
                      <TableCell>{club.email_contact}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button asChild variant="outline" size="sm">
                            <Link href={`/admin/clubs/${club.id}`}>
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(club.id)}>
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
