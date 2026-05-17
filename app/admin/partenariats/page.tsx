"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const mockPartenariats = [
  { id: 1, nom_entreprise: "Google", type_partenariat: "academique", site_web: "https://google.com" },
  { id: 2, nom_entreprise: "Microsoft", type_partenariat: "stage", site_web: "https://microsoft.com" },
  { id: 3, nom_entreprise: "AWS", type_partenariat: "emploi", site_web: "https://aws.amazon.com" },
]

export default function AdminPartenariatsPage() {
  const [partenariats] = useState(mockPartenariats)

  const handleDelete = (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer ce partenariat ?")) {
      console.log("[v0] Delete partenariat:", id)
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
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Partenariats</h1>
              </div>
            </div>
            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/partenariats/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouveau partenariat
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Liste des partenariats</CardTitle>
              <CardDescription>Gérez tous les partenaires de l'école</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Entreprise</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Site web</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partenariats.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.nom_entreprise}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{p.type_partenariat}</Badge>
                      </TableCell>
                      <TableCell>{p.site_web}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button asChild variant="outline" size="sm">
                            <Link href={`/admin/partenariats/${p.id}`}>
                              <Pencil className="h-4 w-4" />
                            </Link>
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => handleDelete(p.id)}>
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
