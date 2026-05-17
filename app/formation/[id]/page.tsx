import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Clock, Users, CheckCircle, User } from "lucide-react"
import Link from "next/link"
import { formationService } from "@/services/formationsService"
import { notFound } from "next/navigation"
import { getInitials } from "@/utils/getInitials"

export default async function ProgramDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
   console.log('ID demandé:', id) 
  
  // Récupérer les données depuis la BD
  let formation
  try {
    const response = await formationService.getFormationById(parseInt(id))
    formation = response.formation
    console.log('Réponse API:', response)
  } catch (error) {
    console.log('Formation non trouvée pour ID:', id) 
    notFound()
  }

  // Parser les données JSON
  const debouches = formation.debouches 
  ? formation.debouches.split(';').map(d => d.trim()).filter(Boolean)
  : []
  const prerequisArray = formation.prerequis 
  ? formation.prerequis.split(';').map(p => p.trim()).filter(Boolean)
  : []
  
  return (
    <main>
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-8">
          <Link
            href="/formation"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux formations
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{formation.nom}</h1>
          {formation.mention_name && (
            <p className="text-sm text-white/70 mb-1">Mention : {formation.mention_name}</p>
          )}
          {formation.mention_responsable && (
            <p className="text-sm text-white/70 mb-4">Responsable : {formation.mention_responsable}</p>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-lg p-6 border border-border">
              <Clock className="w-8 h-8 mb-3" />
              <h3 className="font-bold mb-2">Durée</h3>
              <p className="text-gray-700">{formation.duree || "Non spécifié"}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <Users className="w-8 h-8 mb-3" />
              <h3 className="font-bold mb-2">Niveau</h3>
              <p className="text-gray-700">{formation.niveau}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <CheckCircle className="w-8 h-8 mb-3" />
              <h3 className="font-bold mb-2">Débouchés</h3>
              <p className="text-gray-700">Multiples carrières</p>
            </div>
          </div>

          {formation.mention_description && (
            <div className="bg-primary/5 rounded-lg p-8 border border-primary/20">
              <h2 className="text-2xl font-bold mb-4">À propos du programme</h2>
              <p className="text-gray-700 leading-relaxed">{formation.mention_description}</p>
            </div>
          )}
        </div>
      </section>

      {/* Parcours */}
      {formation.parcours && formation.parcours.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
          <div className="max-w-7xl mx-8">
            <h2 className="text-3xl font-bold mb-4 text-center">Parcours disponibles</h2>
            <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto">
              Choisissez votre spécialisation selon vos ambitions professionnelles
            </p>

            <div className="space-y-8">
              {formation.parcours.map((parcours, idx) => {
                const competences = parcours.competences 
                  ? parcours.competences.split(';').map(c => c.trim()).filter(Boolean)
                  : []
                
                return (
                  <div key={idx} className="bg-card rounded-lg p-8 border border-border hover:border-primary transition">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-lg">{ getInitials(parcours.name) }</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{parcours.name}</h3>
                        {parcours.responsable_name && (
                          <p className="text-sm text-primary flex items-center gap-2 mb-3">
                            <User className="w-4 h-4" />
                            Responsable : {parcours.responsable_name || "Non spécifié"}
                          </p>
                        )}
                        {parcours.description && (
                          <p className="text-gray-700 leading-relaxed mb-4">{parcours.description}</p>
                        )}
                      </div>
                    </div>
                    {competences.length > 0 && (
                      <div className="bg-primary/5 rounded-lg p-6 border border-primary/10">
                        <h4 className="font-bold mb-4">Compétences développées :</h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {competences.map((comp: string, cidx: number) => (
                            <div key={cidx} className="flex items-center gap-3 text-gray-700">
                              <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                              <span>{comp}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* Admission & Careers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-8 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Conditions d'Admission</h2>
            <div className="bg-card rounded-lg p-8 border border-border">
              {formation.modalites && (
                <div className="mb-6">
                  <h3 className="font-bold mb-3">Modalités</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{formation.modalites}</p>
                </div>
              )}
              
              {prerequisArray.length > 0 && (
                <>
                  <h3 className="font-bold mb-4">Prérequis</h3>
                  <ul className="space-y-3 mb-6">
                    {prerequisArray.map((req: string, idx: number) => (
                      <li key={idx} className="flex gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                <p className="text-gray-700 text-sm leading-relaxed">Veuillez visiter la page concours pour plus d'informations sur les dates de concours</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Débouchés Professionnels</h2>
            <div className="bg-card rounded-lg p-8 border border-border">
              {debouches.length > 0 ? (
                <div className="grid grid-cols-1 gap-3">
                  {debouches.map((job: string, idx: number) => (
                    <div key={idx} className="bg-primary/5 rounded-lg p-4 border border-primary/20 flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <p className="font-semibold text-sm text-foreground">{job}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center">Aucun débouché spécifié</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-eni-500 to-eni-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Intéressé par ce programme ?</h2>
          <p className="text-lg text-white/90 mb-8">
            Candidatez maintenant et rejoignez la prochaine génération de professionnels de l'informatique.
          </p>
          <a
            href="https://concours.eni.mg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-all transform hover:scale-105"
          >
            Candidater Maintenant
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}