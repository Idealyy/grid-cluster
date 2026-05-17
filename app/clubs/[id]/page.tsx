import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowLeft, Users, MapPin, Calendar, Mail } from "lucide-react"
import Link from "next/link"

export default function ClubDetailPage({ params }: { params: { id: string } }) {
  const clubsData: Record<string, any> = {
    "1": {
      name: "Club Informatique",
      image: "💻",
      category: "Technique",
      description: "Pour les passionnés de programmation et de technologie",
      president: "Ali Razaf",
      email: "club.informatique@eni.mg",
      founded: "2018",
      members: 120,
      about: `Le Club Informatique est le cœur battant de l'innovation technologique à l'ENI. Nous rassemblons les développeurs, les hackers éthiques et les technophiles pour explorer les frontières de la programmation moderne.

Notre mission est de créer un espace où les passionnés d'informatique peuvent apprendre ensemble, partager leurs connaissances et créer des projets innovants.`,
      activities: [
        {
          title: "Hackathons internes",
          description: "Compétitions mensuelles de programmation avec prizes",
        },
        {
          title: "Ateliers techniques",
          description: "Sessions d'apprentissage sur les langages et frameworks populaires",
        },
        {
          title: "Code Review Sessions",
          description: "Partage et critique constructive de code en groupe",
        },
        {
          title: "Talks & Conférences",
          description: "Invitations d'experts de l'industrie pour discuter des tendances",
        },
      ],
      nextEvent: {
        title: "Python Programming Workshop",
        date: "2025-03-20",
        time: "18:00",
        location: "Salle L201",
        description: "Apprenez les bases de Python avec notre expert senior",
      },
      gallery: [
        { title: "Hackathon 2024", emoji: "🏆" },
        { title: "Workshop JavaScript", emoji: "📚" },
        { title: "Présentation AI", emoji: "🤖" },
      ],
    },
    "2": {
      name: "Club Business",
      image: "💼",
      category: "Entrepreneuriat",
      description: "Développez vos compétences en gestion d'entreprise",
      president: "Marie Durand",
      email: "club.business@eni.mg",
      founded: "2019",
      members: 85,
      about: `Le Club Business est dédié aux étudiants ayant un esprit entrepreneurial. Nous accompagnons les futures créateurs d'entreprise et les futurs managers à travers des ateliers pratiques et du mentorat.`,
      activities: [
        {
          title: "Startup Mentoring",
          description: "Accompagnement personnalisé pour vos idées de startups",
        },
        {
          title: "Business Case Studies",
          description: "Analyse de cas réels et simulation de situations commerciales",
        },
        {
          title: "Networking Events",
          description: "Rencontres avec entrepreneurs et investisseurs",
        },
        {
          title: "Pitch Training",
          description: "Apprenez à présenter votre projet efficacement",
        },
      ],
      nextEvent: {
        title: "Pitch Night avec Investisseurs",
        date: "2025-03-25",
        time: "19:00",
        location: "Auditorium ENI",
        description: "Présentez votre startup devant des investisseurs potentiels",
      },
      gallery: [
        { title: "Startup Summit", emoji: "🚀" },
        { title: "Entrepreneur Interview", emoji: "🎤" },
        { title: "Pitch Competition", emoji: "🏅" },
      ],
    },
    "3": {
      name: "Club Débat",
      image: "🎤",
      category: "Culture",
      description: "Améliorez votre communication et votre esprit critique",
      president: "Jean Pierre",
      email: "club.debat@eni.mg",
      founded: "2020",
      members: 45,
      about: `Le Club Débat cultive l'art de la persuasion, la rhétorique et la pensée critique. Nous participons à des compétitions régionales et créons un environnement où chacun peut améliorer ses talents oratoires.`,
      activities: [
        {
          title: "Débats formels",
          description: "Débats structurés sur des sujets sociaux et politiques",
        },
        {
          title: "Atelier de rhétorique",
          description: "Techniques pour argumenter efficacement",
        },
        {
          title: "Compétitions interécoles",
          description: "Participation à des tournois régionaux de débat",
        },
        {
          title: "Mock Trials",
          description: "Simulations de procès judiciaires",
        },
      ],
      nextEvent: {
        title: "Grand Débat: Tech et Société",
        date: "2025-03-18",
        time: "17:00",
        location: "Amphithéâtre principal",
        description: "Débat public sur l'impact de la technologie dans notre société",
      },
      gallery: [
        { title: "Compétition régionale", emoji: "🏆" },
        { title: "Atelier rhétorique", emoji: "📖" },
        { title: "Débat public", emoji: "💬" },
      ],
    },
    "4": {
      name: "Club Design",
      image: "🎨",
      category: "Créatif",
      description: "Pour les amateurs de design et d'UX/UI",
      president: "Sophie Martin",
      email: "club.design@eni.mg",
      founded: "2021",
      members: 60,
      about: `Le Club Design rassemble les designers, les artistes et les créatifs. Nous explorons le design graphique, l'UX/UI, et l'art digital à travers des projets collaboratifs et des workshops.`,
      activities: [
        {
          title: "Design Workshops",
          description: "Sessions d'apprentissage sur Figma, Adobe Creative Suite, etc.",
        },
        {
          title: "Design Challenges",
          description: "Compétitions créatives avec thèmes variés",
        },
        {
          title: "Portfolio Reviews",
          description: "Critique constructive et feedback sur vos travaux",
        },
        {
          title: "Collaborations créatives",
          description: "Projets en équipe avec d'autres clubs",
        },
      ],
      nextEvent: {
        title: "Design Thinking Workshop",
        date: "2025-03-22",
        time: "14:00",
        location: "Salle créative",
        description: "Apprenez le design thinking pour résoudre des problèmes",
      },
      gallery: [
        { title: "Exposition Design", emoji: "🖼️" },
        { title: "Workshop Figma", emoji: "✏️" },
        { title: "Design Challenge", emoji: "🎯" },
      ],
    },
    "5": {
      name: "Club Environnement",
      image: "🌱",
      category: "Social",
      description: "Œuvrons ensemble pour un avenir durable",
      president: "Rakoto Solofo",
      email: "club.environnement@eni.mg",
      founded: "2022",
      members: 75,
      about: `Le Club Environnement s'engage pour la durabilité et la responsabilité écologique. Nous organisons des initiatives vertes au campus et sensibilisons à l'importance de la protection de l'environnement.`,
      activities: [
        {
          title: "Initiatives vertes",
          description: "Plantations d'arbres et nettoyage du campus",
        },
        {
          title: "Séminaires écologiques",
          description: "Éducation sur les enjeux environnementaux",
        },
        {
          title: "Projets de recyclage",
          description: "Programme de recyclage au campus",
        },
        {
          title: "Actions de sensibilisation",
          description: "Campagnes pour l'environnement et le développement durable",
        },
      ],
      nextEvent: {
        title: "Journée du nettoyage écologique",
        date: "2025-04-05",
        time: "09:00",
        location: "Campus ENI et alentours",
        description: "Grand nettoyage communautaire avec sensibilisation écologique",
      },
      gallery: [
        { title: "Plantation d'arbres", emoji: "🌳" },
        { title: "Nettoyage communautaire", emoji: "♻️" },
        { title: "Séminaire écologique", emoji: "🌍" },
      ],
    },
    "6": {
      name: "Club Sport",
      image: "⚽",
      category: "Sport",
      description: "Activités sportives et compétitions interécoles",
      president: "Victor Andrianampoinimerina",
      email: "club.sport@eni.mg",
      founded: "2017",
      members: 150,
      about: `Le Club Sport est le plus grand club de l'ENI. Nous organisons des activités sportives, des tournois et représentons l'école lors de compétitions interécoles.`,
      activities: [
        {
          title: "Football et Basketball",
          description: "Entraînements réguliers et matchs interécoles",
        },
        {
          title: "Tournois internes",
          description: "Compétitions amicales entre équipes",
        },
        {
          title: "Fitness & Wellness",
          description: "Sessions de yoga, fitness et bien-être",
        },
        {
          title: "Events sportifs",
          description: "Marathons, courses d'orientation et challenges sportifs",
        },
      ],
      nextEvent: {
        title: "Tournoi Football ENI vs Autres Écoles",
        date: "2025-03-30",
        time: "15:00",
        location: "Stade ENI",
        description: "Grand tournoi amical de football entre écoles",
      },
      gallery: [
        { title: "Match de football", emoji: "⚽" },
        { title: "Session de fitness", emoji: "💪" },
        { title: "Tournoi interécoles", emoji: "🏆" },
      ],
    },
  }

  const club = clubsData[params.id] || clubsData["1"]

  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/vie-etudiants"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la vie étudiante
          </Link>
          <div className="flex items-start gap-6 mb-8">
            <div className="text-6xl">{club.image}</div>
            <div>
              <span className="text-sm bg-white/20 px-3 py-1 rounded-full">{club.category}</span>
              <h1 className="text-4xl md:text-5xl font-bold mt-3">{club.name}</h1>
              <p className="text-lg text-white/90 mt-2">{club.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-card rounded-lg p-6 border border-border">
              <Users className="w-5 h-5 text-primary mb-2" />
              <p className="text-sm text-gray-700 mb-1">Membres</p>
              <p className="text-2xl font-bold">{club.members}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <MapPin className="w-5 h-5 text-primary mb-2" />
              <p className="text-sm text-gray-700 mb-1">Président</p>
              <p className="text-lg font-bold">{club.president}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <Calendar className="w-5 h-5 text-primary mb-2" />
              <p className="text-sm text-gray-700 mb-1">Fondé en</p>
              <p className="text-2xl font-bold">{club.founded}</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border">
              <Mail className="w-5 h-5 text-primary mb-2" />
              <p className="text-sm text-gray-700 mb-1">Email</p>
              <p className="text-sm font-bold break-all">{club.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">À propos du club</h2>
          <div className="bg-card rounded-lg p-8 border border-border">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{club.about}</p>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Nos activités</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {club.activities.map((activity: any, idx: number) => (
              <div key={idx} className="bg-card rounded-lg p-6 border border-border hover:border-primary transition">
                <h3 className="font-bold mb-2">{activity.title}</h3>
                <p className="text-gray-700 text-sm">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Event */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Prochain événement</h2>
          <div className="bg-gradient-to-br from-eni-500/10 to-eni-500/10 rounded-lg p-8 border-2 border-primary">
            <div className="flex items-start gap-6">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4">{club.nextEvent.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>
                      {new Date(club.nextEvent.date).toLocaleDateString("fr-FR")} à {club.nextEvent.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span>{club.nextEvent.location}</span>
                  </div>
                </div>
                <p className="text-gray-700 mt-4">{club.nextEvent.description}</p>
              </div>
              <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition whitespace-nowrap h-fit">
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold mb-8">Galerie</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {club.gallery.map((item: any, idx: number) => (
              <div
                key={idx}
                className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary transition group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-eni-500/20 to-eni-500/20 h-40 flex items-center justify-center text-5xl group-hover:scale-110 transition transform">
                  {item.emoji}
                </div>
                <div className="p-4">
                  <h4 className="font-bold group-hover:text-primary transition">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-eni-500 to-eni-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Intéressé par ce club ?</h2>
          <p className="text-lg text-white/90 mb-8">
            Rejoignez-nous et faites partie d'une communauté engagée et passionnée.
          </p>
          <button className="px-8 py-3 bg-white text-primary font-bold rounded-lg hover:bg-white/90 transition-all transform hover:scale-105">
            Demander l'adhésion
          </button>
        </div>
      </section>

      <Footer />
    </main>
  )
}
