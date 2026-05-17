'use client'
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Mail, School2, BookOpen, Users, Globe, Handshake } from "lucide-react"
import { Teacher } from "@/types/teacher"
import { useEffect, useState } from "react"
import { teacherService } from "@/services/teacherService"

export default function DirectionPage() {
  
  const [teachers, setTeachers]= useState<Teacher[]>([])
  useEffect(()=>{
     const fetchTeachers = async () => {
          const peoples = (await teacherService.getAllTeachers()).teachers
          // Trier par ID croissant (les plus anciens en premier)
          const sorted = peoples.sort((a, b) => (a.id as number) - (b.id as number))
          setTeachers(sorted)
        }
        fetchTeachers()
  },[])


  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 flex items-center">
            ENI
            <School2 className="ms-4" size={60} />
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            École Ingénieuse, La pépinière des élites informaticiennes
          </p>
        </div>
      </section>

      {/* À Propos de l'ENI */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-36">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">À Propos de l'ENI</h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Mission */}
            <div className="bg-eni-500/20 p-8 rounded-lg border border-eni-500/20">
              <h3 className="text-2xl font-bold mb-4 text-eni-700">Notre Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                Notre mission est de former une génération de professionnels de l'informatique créatifs et éthiques, prêts à exceller dans un monde numérique en constante évolution. Nous nous engageons à contribuer au développement durable de Madagascar en offrant une éducation de qualité qui transcende les frontières.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-eni-500/20 p-8 rounded-lg border border-eni-700/20">
              <h3 className="text-2xl font-bold mb-4 text-eni-700">Notre Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                Nous aspirons à être reconnus comme un centre d'excellence en informatique, formant des leaders influents dans l'industrie technologique mondiale. Notre vision est de créer un environnement d'apprentissage dynamique et inclusif, favorisant l'innovation et contribuant au progrès socio-économique de notre nation et du monde.
              </p>
            </div>
          </div>

          {/* Points Forts */}
          <div className=" text-gray-700 mx-8 border border-eni-500 rounded-lg p-8 mb-12">
            <h3 className="text-2xl font-bold mb-6">Nos Forces</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <BookOpen className="w-8 h-8 text-eni-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Programme Académique de Pointe</h4>
                  <p className="text-gray-500">Formations innovantes et adaptées aux besoins du marché</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Users className="w-8 h-8 text-eni-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Corps Professoral d'Excellence</h4>
                  <p className="text-gray-500">Enseignants expérimentés et passionnés</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Globe className="w-8 h-8 text-eni-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Reconnue à l'International</h4>
                  <p className="text-gray-500">Partenariats internationaux et standards mondiaux</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Handshake className="w-8 h-8 text-eni-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Collaborations Stratégiques</h4>
                  <p className="text-gray-500">En collaboration avec diverses entreprises</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-40">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Équipe de Direction</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            L’ENI est dirigée par un corps académique expérimenté, garant de la qualité et de la modernité des formations.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="bg-linear-to-br from-eni-500/20 to-eni-500/20 h-32 flex items-center justify-center text-5xl">
                  {teacher.sexe == "homme" ? "👨‍💼" : "👩‍🔬"}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold mb-1">{teacher.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-4">{teacher.grades}</p>
                  <p className="text-gray-700 text-sm mb-6 line-clamp-2">{teacher.biography}</p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{teacher.email}</span>
                    </div>
                    {/* <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-primary transition">
                      <Phone className="w-4 h-4" />
                      <span>{teacher.phone}</span>
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Facts */}
      {/* <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-r from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">Chiffres Clés</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">15</div>
              <p className="text-gray-700">Enseignants permanents</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10</div>
              <p className="text-gray-700">Enseignants vacataires</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">41</div>
              <p className="text-gray-700">Personnel administratif</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1983</div>
              <p className="text-gray-700">Année de création</p>
            </div>
          </div>
        </div>
      </section> */}

      <Footer />
    </main>
  )
}
