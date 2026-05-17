"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { useState, useEffect } from "react"
import { ArrowRight, Award, Users, Globe, GraduationCap, Clock1, GitBranch, Code, Server, Laptop, TrendingUp, Brain, ClipboardCheck, Shield, Loader2 } from "lucide-react"
import { formationService } from "@/services/formationsService"
import { parcoursService } from "@/services/parcoursService"
import type { Formation } from "@/types/formations"
import type { Parcours } from "@/types/parcours"

export default function FormationPage() {
  const [formations, setFormations] = useState<Formation[]>([])
  const [parcours, setParcours] = useState<Parcours[]>([])
  const [isLoadingFormations, setIsLoadingFormations] = useState(true)
  const [isLoadingParcours, setIsLoadingParcours] = useState(true)
  const [mentions, setMentions] = useState<string[]>([])

  // Charger les formations
  useEffect(() => {
    const fetchFormations = async () => {
      try {
        setIsLoadingFormations(true)
        const res = await formationService.getAllFormations()
        const data = Array.isArray(res.formations) ? res.formations : []
        setFormations(data)
        
        // Extraire les mentions uniques
        const uniqueMentions = Array.from(
          new Set(
            data
              .map(f => f.mention_name)
              .filter((name): name is string => Boolean(name))
          )
        )
        setMentions(uniqueMentions)
      } catch (error) {
        console.error("Erreur lors du chargement des formations:", error)
      } finally {
        setIsLoadingFormations(false)
      }
    }

    fetchFormations()
  }, [])

  // Charger les parcours
  useEffect(() => {
    const fetchParcours = async () => {
      try {
        setIsLoadingParcours(true)
        const res = await parcoursService.getAllParcours()
        const data = Array.isArray(res.parcours) ? res.parcours : []
        setParcours(data)
      } catch (error) {
        console.error("Erreur lors du chargement des parcours:", error)
      } finally {
        setIsLoadingParcours(false)
      }
    }

    fetchParcours()
  }, [])

  // Icônes pour les parcours
  const getParcoursIcon = (name: string) => {
    const lowerName = name.toLowerCase()
    if (lowerName.includes("logiciel") || lowerName.includes("génie")) return <Code size={20} />
    if (lowerName.includes("réseau") || lowerName.includes("système")) return <Server size={20} />
    if (lowerName.includes("informatique générale")) return <Laptop size={20} />
    if (lowerName.includes("digital") || lowerName.includes("métier")) return <TrendingUp size={20} />
    if (lowerName.includes("données") || lowerName.includes("gouvernance")) return <Brain size={20} />
    if (lowerName.includes("cyber") || lowerName.includes("sécurité")) return <Shield size={20} />
    if (lowerName.includes("audit")) return <ClipboardCheck size={20} />
    return <Code size={20} />
  }

  // Obtenir les parcours d'une formation
  const getFormationParcours = (formation: Formation) => {
    if (!formation.parcours || formation.parcours.length === 0) return []
    return formation.parcours.slice(0, 3)
  }
  
  const uniqueParcours = parcours.reduce((acc, current) => {
  const exists = acc.find(p => p.name === current.name)
  if (!exists) {
    acc.push(current)
  }
  return acc
}, [] as Parcours[])

  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 flex items-center">
            Nos Formations <GraduationCap className="ms-15" size={100}/> 
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            L'ENI propose des formations académiques et professionnelles de haut niveau adaptées aux besoins du marché
            technologique actuel et aux aspirations de nos étudiants.
          </p>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-background flex justify-center items-center">
        <div className="max-w-6xl w-full text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Programmes Principaux</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            Découvrez nos cycles de formation adaptés à chaque niveau et objectif professionnel.
          </p>
          
          {/* Mentions */}
          {mentions.length > 0 && (
            <div className="flex items-center justify-center space-x-3 text-center text-gray-700 mb-16 max-w-2xl mx-auto flex-wrap gap-2">
              <h2>Mentions:</h2> 
              {mentions.map((mention, idx) => (
                <span key={idx} className="px-3 rounded-full bg-primary/10">
                  {mention}
                </span>
              ))}
            </div>
          )}

          {/* Loader */}
          {isLoadingFormations ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : formations.length === 0 ? (
            <p className="text-gray-500 py-20">Aucune formation disponible pour le moment.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-10 justify-center">
              {formations.map((formation) => (
                <Link key={formation.id} href={`/formation/${formation.id}`}>
                  <div className="h-full group bg-card shadow-lg rounded-xl p-8 border hover:shadow-2xl border-eni-700 transition-all duration-300 cursor-pointer overflow-hidden relative flex flex-col justify-between text-left sm:text-center">

                    {/* Étiquette EN LIGNE */}
                    {formation.enLigne && (
                      <span className="absolute top-4 right-4 bg-eni-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                        En ligne
                      </span>
                    )}

                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-foreground mb-3 transition">
                        {formation.nom}
                      </h3>

                      <div className="flex justify-center space-x-2 text-sm text-gray-700 flex-wrap gap-2">
                        {formation.duree && (
                          <span className="flex items-center border border-eni-600 rounded-full px-3">
                            <Clock1 size={15} className="me-2" />
                            {formation.duree}
                          </span>
                        )}
                        {formation.mention_name && (
                          <span className="flex items-center border border-eni-600 rounded-full px-3">
                            <GitBranch size={15} className="me-2" />
                            {formation.mention_name}
                          </span>
                        )}
                      </div>
                    </div>

                    {formation.mention_description && (
                      <p className="text-gray-700 mb-6 line-clamp-3 text-center text-sm">
                        {formation.mention_description}
                      </p>
                    )}

                    {/* Parcours */}
                    {getFormationParcours(formation).length > 0 && (
                      <div className="mb-8">
                        <div className="flex flex-wrap justify-center gap-2">
                          {getFormationParcours(formation).map((p) => (
                            <span key={p.id} className="text-xs bg-eni-400 text-gray-500 px-3 py-1 rounded-full">
                              {p.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-2 text-gray-500 group-hover:gap-3 transition-all">
                      En savoir plus
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-eni-300 flex justify-center items-center">
        <div className="max-w-6xl w-full text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Parcours</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            Choisissez votre domaine de spécialisation et devenez expert dans votre champ.
          </p>

          {isLoadingParcours ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : uniqueParcours.length === 0 ? (
            <p className="text-gray-500 py-20">Aucun parcours disponible pour le moment.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
              {uniqueParcours.map((spec) => (
                <div
                  key={spec.id}
                  className="bg-card rounded-xl p-6 border border-gray-700 hover:shadow-lg transition-all text-center group cursor-pointer w-full sm:w-48 flex flex-col items-center"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition transform">
                    {getParcoursIcon(spec.name)}
                  </div>
                  <h4 className="font-bold text-sm mb-2 text-foreground">{spec.name}</h4>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Curriculum Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            Points forts de nos formations
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg p-8 border border-border hover:border-primary hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Formation Professionnalisante</h3>
              <p className="text-gray-700">
                Des programmes axés sur la pratique pour former des ingénieurs prêts à relever les défis du numérique.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border hover:border-primary hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Encadrement Expert</h3>
              <p className="text-gray-700">
                Des enseignants-chercheurs qualifiés assurent un suivi rigoureux et une formation de qualité.
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border hover:border-primary hover:shadow-lg transition-all">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Innovation & Ouverture</h3>
              <p className="text-gray-700">
                Formation hybride, partenariats internationaux et spécialités modernes comme l'IA et la cybersécurité.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}