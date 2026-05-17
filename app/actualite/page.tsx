'use client'
import { Navigation } from "@/components/navigation"
import Link from "next/link"
import { Newspaper, Goal, GraduationCap, ArrowRight, ArrowLeft, Clock2, Loader2 } from "lucide-react"
import { useEffect, useState } from "react"
import { Actualite } from "@/types/actualite"
import { actualiteService } from "@/services/actualiteService"
import { formationService } from "@/services/formationsService"
import { parcoursService } from "@/services/parcoursService"
import type { Formation } from "@/types/formations"
import type { Parcours } from "@/types/parcours"
import api from "@/api/axiosInstance"

export default function ActualitePage() {
  const [formations, setFormations] = useState<Formation[]>([])
  const [parcours, setParcours] = useState<Parcours[]>([])
  const [actualites, setActualites] = useState<Actualite[]>([])
  const [isLoadingFormations, setIsLoadingFormations] = useState(true)
  const [isLoadingActualites, setIsLoadingActualites] = useState(true)
  const [page, setPage] = useState<number>(1)
  const PAGE_SIZE = 3

  // Charger les formations
  useEffect(() => {
    const fetchFormations = async () => {
      try {
        setIsLoadingFormations(true)
        const res = await formationService.getAllFormations()
        const data = Array.isArray(res.formations) ? res.formations : []
        setFormations(data)
        
        // Extraire tous les parcours uniques de toutes les formations
        const allParcours: Parcours[] = []
        data.forEach(formation => {
          if (formation.parcours && Array.isArray(formation.parcours)) {
            formation.parcours.forEach(p => {
              if (!allParcours.find(existing => existing.id === p.id)) {
                allParcours.push(p)
              }
            })
          }
        })
        setParcours(allParcours)
      } catch (error) {
        console.error("Erreur lors du chargement des formations:", error)
      } finally {
        setIsLoadingFormations(false)
      }
    }

    fetchFormations()
  }, [])

  // Charger les actualités
  useEffect(() => {
    const fetchActualites = async () => {
      try {
        setIsLoadingActualites(true)
        const res = await actualiteService.getAllActualites()
        setActualites(res.actus || [])
      } catch (error) {
        console.error("Erreur lors du chargement des actualités:", error)
      } finally {
        setIsLoadingActualites(false)
      }
    }
    fetchActualites()
  }, [])

  // Obtenir les parcours d'une formation
  const getFormationParcours = (formation: Formation) => {
    if (!formation.parcours || formation.parcours.length === 0) return []
    return formation.parcours
  }

  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-8 px-4">
          <h1 className="text-2xl font-bold mb-4 flex items-center">
            <Goal className="me-3" size={50} />
            Mission & Vision
          </h1>
          <p className="text-white/90 text-lg text-justify">
            Notre mission est de former une génération de professionnels de l'informatique créatifs et éthiques, 
            prêts à exceller dans un monde numérique en constante évolution. Nous nous engageons à contribuer au 
            développement durable de Madagascar en offrant une éducation de qualité qui transcende les frontières.
            Notre Vision est d'être reconnus comme un centre d'excellence en informatique, formant des leaders 
            influents dans l'industrie technologique mondiale. Nous aspirons à créer un environnement d'apprentissage 
            dynamique et inclusif, favorisant l'innovation et contribuant au progrès socio-économique de notre nation 
            et du monde.
          </p>
        </div>
      </section>

      {/* Programs Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 flex items-center">
            <GraduationCap className="me-3" size={50} />
            Formations & Parcours
          </h2>

          {isLoadingFormations ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : formations.length === 0 ? (
            <p className="text-gray-500 text-center py-20">
              Aucune formation disponible pour le moment.
            </p>
          ) : (
            <div className="relative">
              {/* Center line for md+ */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border transform -translate-x-1/2" />
              
              {formations.map((formation, idx) => {
                const isRight = idx % 2 === 1
                return (
                  <div key={formation.id} className="md:flex md:items-start md:justify-between md:gap-8 mb-8">
                    {/* Left column on md: either content or spacer */}
                    <div className={`md:w-1/2 ${isRight ? "md:order-2 md:pl-8" : "md:order-1 md:pr-8"}`}>
                      <div className="bg-card border-l-4 border-eni-700 rounded-lg p-6 shadow-sm hover:shadow-md transition">
                        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                          <h3 className="text-lg font-bold">{formation.nom}</h3>
                          <div className="flex items-center gap-2 text-sm">
                            {formation.duree && (
                              <span className="px-2 py-1 rounded-md bg-gray-200">
                                {formation.duree}
                              </span>
                            )}
                            {formation.mention_name && (
                              <span className="px-2 py-1 rounded-md bg-eni-100 text-eni-700">
                                {formation.mention_name}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {formation.mention_description && (
                          <p className="text-sm text-gray-500 mb-3">
                            {formation.mention_description}
                          </p>
                        )}
                        
                        {getFormationParcours(formation).length > 0 && (
                          <ul className="text-sm space-y-1">
                            {getFormationParcours(formation).map((parcours) => (
                              <li key={parcours.id} className="flex items-center gap-2">
                                <span className="mt-1 text-primary">•</span>
                                <span className="bg-eni-500 text-white px-2 py-1 rounded-full text-xs">
                                  {parcours.name}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <div className={`md:w-1/2 ${isRight ? "md:order-1 md:pr-8" : "md:order-2 md:pl-8"}`}>
                      <div className="md:hidden" />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* All News */}
      <section id="actualite" className="py-16 px-4 sm:px-6 lg:px-8 bg-eni-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
            <h2 className="text-2xl font-bold flex items-center">
              <Newspaper className="me-3" size={50} />
              Actualités
            </h2>
          </div>

          {isLoadingActualites ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : actualites.length === 0 ? (
            <p className="text-gray-500 text-center py-20">
              Aucune actualité disponible pour le moment.
            </p>
          ) : (
            <div className="space-y-4 md:flex md:justify-center md:space-x-4 md:space-y-0">
              {(() => {
                // Sort by id desc so the latest (highest id) appear first
                const sorted = [...actualites].sort((a, b) => (b.id as number) - (a.id as number))
                const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
                const start = (page - 1) * PAGE_SIZE
                const pageItems = sorted.slice(start, start + PAGE_SIZE)

                return (
                  <>
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className={`px-4 py-2 rounded-lg ${
                        page === 1 ? 'opacity-0' : 'border border-border hover:bg-card'
                      }`}
                      aria-label="Page précédente"
                    >
                      <ArrowLeft />
                    </button>
                    
                    {pageItems.map((actualite) => (
                      <Link key={actualite.id} href={`/actualite/${actualite.id}`}>
                        <div className="w-full h-full flex flex-col bg-white justify-start p-5 rounded-2xl shadow-lg hover:shadow-xl transition">
                          <div className="w-full h-50 relative border-2 border-gray-700 rounded-2xl overflow-hidden mb-4">
                            <img
                              src={`${api.defaults.baseURL}/images/${actualite.image_id}/download/`}
                              alt={actualite.titre}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="w-full p-6">
                            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                              <h3 className="text-xl font-bold">{actualite.titre}</h3>
                              <p className="flex items-center text-sm text-gray-500">
                                <Clock2 className="me-2" size={19} />
                                {new Date(actualite.updated_at).toLocaleDateString()}
                              </p>
                            </div>
                            <p className="text-gray-700">
                              {actualite.description.substring(0, 150)}...
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                    
                    <button
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      disabled={page === totalPages}
                      className={`px-4 py-2 rounded-lg ${
                        page === totalPages ? 'opacity-0' : 'border border-border hover:bg-card'
                      }`}
                      aria-label="Page suivante"
                    >
                      <ArrowRight />
                    </button>
                  </>
                )
              })()}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}