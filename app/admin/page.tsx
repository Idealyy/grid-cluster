"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import {
  Newspaper,
  User,
  GraduationCap,
  Building,
  Award,
  FormInputIcon,
  Image,
  Trophy,
  Settings2,
  BookCopy
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { actualiteService } from "@/services/actualiteService"

export default function AdminDashboard() {
  const [actualitesTotal, setActualitesTotal] = useState<number>(0);
  useEffect(() => {
    // Fetch actualites from the API
    const fetchDashData = async () => {
      try {
        const data = await actualiteService.getAllActualites();
        setActualitesTotal(data.total);
      } catch (error) {
        console.error("Failed to fetch actualites", error);
      }
    };
    fetchDashData();
  }, []);
  const sections = [
    {
      title: "Actualités",
      description: "Gérer les actualités et événements",
      icon: Newspaper,
      href: "/admin/actualites",
      color: "bg-primary/10 text-primary",
      count: `${actualitesTotal} articles`,
    },
    {
      title: "Enseignants",
      description: "Gérer les profils des enseignants",
      icon: User,
      href: "/admin/enseignants",
      color: "bg-secondary/10 text-secondary",
      count: "45 enseignants",
    },
    {
      title: "Mentions",
      description: "Gérer les mentions académiques",
      icon: GraduationCap,
      href: "/admin/mentions",
      color: "bg-accent/10 text-accent",
      count: "8 mentions",
    },
    {
      title: "Parcours",
      description: "Gérer les parcours de formation",
      icon: BookCopy,
      href: "/admin/parcours",
      color: "bg-primary/10 text-primary",
      count: "15 parcours",
    },
    {
      title: "Clubs",
      description: "Gérer les clubs étudiants",
      icon: Trophy,
      href: "/admin/clubs",
      color: "bg-secondary/10 text-secondary",
      count: "10 clubs",
    },
    {
      title: "Partenariats",
      description: "Gérer les partenaires",
      icon: Building,
      href: "/admin/partenariats",
      color: "bg-accent/10 text-accent",
      count: "25 partenaires",
    },
    {
      title: "Prix",
      description: "Gérer les prix et récompenses",
      icon: Award,
      href: "/admin/prix",
      color: "bg-primary/10 text-primary",
      count: "18 prix",
    },
    {
      title: "Témoignages",
      description: "Gérer les témoignages d'alumni",
      icon: FormInputIcon,
      href: "/admin/temoignages",
      color: "bg-secondary/10 text-secondary",
      count: "32 témoignages",
    },
    {
      title: "Images",
      description: "Gérer la bibliothèque d'images",
      icon: Image,
      href: "/admin/images",
      color: "bg-accent/10 text-accent",
      count: "156 images",
    },
    {
      title: "Administrateurs",
      description: "Gérer les comptes administrateurs",
      icon: Settings2,
      href: "/admin/admins",
      color: "bg-primary/10 text-primary",
      count: "5 admins",
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <p className="text-gray-700 mt-2">Gérez tout le contenu du site ENI depuis cette interface</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sections.map((section) => {
          const Icon = section.icon
          return (
            <Card key={section.href} className="hover:shadow-lg transition-shadow border-0 shadow-sm">
              <CardHeader>
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${section.color} mb-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{section.count}</span>
                  <Button asChild variant="outline" size="sm">
                    <Link href={section.href}>Gérer</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
