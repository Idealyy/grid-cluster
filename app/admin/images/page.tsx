"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Plus, Trash2, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

const mockImages = [
  {
    id: 1,
    nom_fichier: "campus.jpg",
    chemin: "/university-campus-students.jpg",
    type: "actualite",
    created_at: "2024-01-15",
  },
  {
    id: 2,
    nom_fichier: "hackathon.jpg",
    chemin: "/hackathon-coding-event.jpg",
    type: "actualite",
    created_at: "2024-02-20",
  },
  { id: 3, nom_fichier: "google-logo.png", chemin: "/google-logo.png", type: "partenariat", created_at: "2024-03-10" },
]

export default function AdminImagesPage() {
  const [images] = useState(mockImages)

  const handleDelete = (id: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette image ?")) {
      console.log("[v0] Delete image:", id)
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
                <h1 className="text-2xl font-bold tracking-tight text-eni-900">Gestion des Images</h1>
              </div>
            </div>
            <Button asChild variant="secondary" className="bg-white text-eni-900">
              <Link href="/admin/images/new">
                <Plus className="mr-2 h-4 w-4" />
                Nouvelle image
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardHeader>
              <CardTitle>Bibliothèque d'images</CardTitle>
              <CardDescription>Gérez toutes les images du site</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((img) => (
                  <Card key={img.id} className="overflow-hidden">
                    <div className="relative aspect-video bg-muted">
                      <Image
                        src={img.chemin || "/placeholder.svg"}
                        alt={img.nom_fichier}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <p className="font-medium text-sm truncate">{img.nom_fichier}</p>
                      <Badge variant="secondary" className="mt-2">
                        {img.type}
                      </Badge>
                      <div className="flex gap-2 mt-3">
                        <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(img.id)}>
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
