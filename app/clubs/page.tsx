import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import c2e from "@/assets/clubs/c2e.png"
import cerise from "@/assets/clubs/cerise.jpeg"
import c3lf from "@/assets/clubs/c3lf.jpeg"
import echecs from "@/assets/clubs/chess.jpeg"
import hoopers from "@/assets/clubs/hoops.jpeg"
import dsa from "@/assets/clubs/dsa.jpeg"

export default function Clubs() {
  const clubs = [
    {
      id: 1,
      name: "C2E",
      category: "",
      description: "communauté d'entraide des étudiants",
      president: "Ali Lorem",
      image: c2e,
    },
    {
      id: 2,
      name: "CERISE",
      category: "Robotique - Electronique - Système Embraquées - IoT",
      description: "Club technique et scientifique",
      president: "Marie Ipsum",
      image: cerise,
    },
    {
      id: 3,
      name: "DSA",
      category: "Data Structure & Algorithm",
      description: "",
      president: "Jean Dolor",
      image: dsa,
    },
    {
      id: 4,
      name: "C3LF",
      category: "Linux",
      description: "Partage de connaissance et de tutoriels concernant Linux et les logiciels libres tous confondus",
      president: "Sophie Sit",
      image: c3lf,
    },
    {
      id: 5,
      name: "Club d'échecs",
      category: "Jeux de société",
      description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
      president: "Rakoto Ipsum",
      image: echecs,
    },
    {
      id: 6,
      name: "Hoopers",
      category: "Sport - Basketball",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.",
      president: "Victor Dolor",
      image: hoopers,
    },
  ]

  return (
    <main>
      <Navigation />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Clubs & Associations</h1>
            <p className="text-lg text-gray-700 max-w-2xl">
              L'ENI propose une vie étudiante riche avec des clubs et associations pour tous les intérêts
              technologiques.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {clubs.map((club, index) => (
              <div
                key={index}
                className="bg-card rounded-lg p-6 border border-border hover:shadow-lg hover:border-primary transition-all"
              >
                {/* <div className="text-5xl mb-4">{club.icon}</div> */}
                <h3 className="text-lg font-bold mb-2">{club.name}</h3>
                <p className="text-sm text-gray-700 mb-4">{club.description}</p>
                <div className="space-y-2 text-sm">
                  <p>
                    {/* <span className="font-bold">{club.members}</span> membres */}
                  </p>
                  {/* <p className="text-xs text-gray-700 italic">{club.activities}</p> */}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-secondary rounded-lg p-8 border border-border">
            <h2 className="text-2xl font-bold mb-4">Pourquoi rejoindre un club ?</h2>
            <ul className="space-y-3 text-sm">
              <li>✓ Approfondir vos connaissances dans un domaine spécifique</li>
              <li>✓ Réseauter avec des étudiants partageant vos intérêts</li>
              <li>✓ Participez à des compétitions et hackathons</li>
              <li>✓ Développer votre portfolio et expérience professionnelle</li>
              <li>✓ Rencontrer des intervenants et professionnels du secteur</li>
              <li>✓ Améliorer vos compétences en travail d'équipe et leadership</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
