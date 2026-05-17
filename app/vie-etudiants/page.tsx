import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import Image from "next/image";
import Link from "next/link";
import { HeartHandshakeIcon, PuzzleIcon } from "lucide-react";
import c2e from "@/assets/clubs/c2e.png";
import cerise from "@/assets/clubs/cerise.jpeg";
import c3lf from "@/assets/clubs/c3lf.jpeg";
import echecs from "@/assets/clubs/chess.jpeg";
import hoopers from "@/assets/clubs/hoops.jpeg";
import dsa from "@/assets/clubs/dsa.jpeg";

import event1a from "@/styles/event1a.jpg";
import event1b from "@/styles/event1b.jpg";
import event2a from "@/styles/event2a.jpg";
import event2b from "@/styles/event2b.jpg";
import event3c from "@/styles/event3c.jpg";
import event3d from "@/styles/event3d.jpg";

import devhuntMain from "@/styles/devhunt.jpg"; // image 9:16 avec le mot Devhunt
import devhuntImg1 from "@/styles/devhunt0.jpg";
import devhuntImg2 from "@/styles/devhunt2.jpg";
import devhuntImg3 from "@/styles/devhunt1.jpg";

export default function VieEtudiantsPage() {
  const events = [
    {
      title:
        "La jeunesse malgache brille au PARC 2025 avec une 3ᵉ place continentale",
      category: "Compétition & Innovation",
      description:
        "L’équipe SakaITany, entièrement féminine, a décroché la 3ᵉ place au niveau continental lors de la finale du Pan African Robotics Competition (PARC) 2025 – Engineers League, tenue au Sénégal le 19 juillet 2025. Une performance qui met en valeur l’excellence académique et l’engagement des étudiants malgaches dans la robotique et l’innovation en Afrique.",

      images: [event1a, event1b],
    },
    {
      title: "Victoire éclatante de l’ENI au TECHNORION MADA 2025",
      category: "Compétition & Innovation",
      description:
        "Les étudiants de l’ENI ont remporté le premier prix aux catégories Cozmoclench et Meshmerize lors du TECHNORION MADA 2025. Ils représenteront fièrement Madagascar à la compétition mondiale de robotique en Inde.",
      images: [event2a, event2b],
    },
    {
      title: "L’ENI se distingue à l’international grâce au 3ᵉ prix CONFEJES",
      category: "Innovation & Distinction",
      description:
        "Narovanjanahary Mandasoa Esther, étudiante en M2 GB à l’ENI, a remporté le 3ᵉ prix international du concours numérique de la CONFEJES avec son projet innovant « ECO TREASURE », dédié à la lutte contre le changement climatique.",
      images: [event3c, event3d],
    },
  ];
  const clubs = [
    {
      id: 1,
      name: "C2E",
      category: "",
      description: "communauté d'entraide des étudiants",
      lien: "https://www.facebook.com/groups/entraide.mg/",
      image: c2e,
    },
    {
      id: 2,
      name: "CERISE",
      category: "Robotique - Electronique - Système Embraquées - IoT",
      description: "Club technique et scientifique",
      lien: "https://www.facebook.com/profile.php?id=61573393085621",
      image: cerise,
    },
    {
      id: 3,
      name: "DSA",
      category: "Data Structure & Algorithm",
      description: "",
      lien: "https://www.facebook.com/eni.dsa.club",
      image: dsa,
    },
    {
      id: 4,
      name: "C3LF",
      category: "Linux",
      description:
        "Partage de connaissance et de tutoriels concernant Linux et les logiciels libres tous confondus",
      lien: "https://www.facebook.com/profile.php?id=100085653040814",
      image: c3lf,
    },
    {
      id: 5,
      name: "Club d'échecs",
      category: "Jeux de société",
      description: "",
      lien: "https://www.facebook.com/profile.php?id=61573103717660",
      image: echecs,
    },
    {
      id: 6,
      name: "Hoopers",
      category: "Sport - Basketball",
      description: "",
      lien: "https://www.facebook.com/profile.php?id=100089456044367",
      image: hoopers,
    },
  ];

  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-8">
          <h1 className="text-4xl md:text-5xl flex items-center lg:text-6xl font-bold mb-6">
            Vie Étudiante <HeartHandshakeIcon className="ms-15" size={100} />{" "}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Bien plus qu'une école, l'ENI est une communauté vibrant avec des
            activités et des amitiés qui marquent la vie des étudiants.
          </p>
        </div>
      </section>

      
            {/* Devhunt – Événement universitaire */}
           {/* Devhunt – Événement universitaire */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-eni-300/20">
        <div className="max-w-7xl mx-auto">
          {/* En-tête */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-eni-500">
                Événement universitaire
              </p>
              <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-eni-900">
                Devhunt : 24 heures pour imaginer, coder et se dépasser
              </h2>
            </div>

            {/* Petit badge material design */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 shadow-md border border-eni-500/20">
              <span className="h-2 w-2 rounded-full bg-eni-500" />
              <span className="text-xs font-medium text-eni-700">
                Compétition &amp; Innovation – ENI
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[1.15fr,1fr] gap-10 items-start">
            {/* Carte texte */}
            <div className="bg-white rounded-3xl shadow-xl border border-eni-500/25 relative overflow-hidden">
              {/* Accent vertical vert */}
              <div className="absolute inset-y-0 left-0 w-1.5 bg-eni-500 rounded-r-full" />

              <div className="relative p-8 lg:p-10 space-y-5">
                {/* Bloc 1 */}
                <p className="text-gray-800 leading-relaxed">
                  Depuis 2022, Devhunt est devenu un rendez-vous incontournable
                  de la vie étudiante à l’ENI – École Nationale d’Informatique.
                  Chaque année, cet événement réunit étudiants, enseignants et
                  professionnels du secteur tech autour d’une même passion :
                  créer, innover et repousser ses limites.
                </p>
                <p className="text-gray-800 leading-relaxed">
                  Devhunt, ce n’est pas seulement une compétition, c’est aussi
                  un moment fort de partage, de rencontres et d’émulation, qui
                  reflète l’esprit de l’ENI et de sa communauté.
                </p>

                {/* Séparateur subtil */}
                <div className="h-px w-16 bg-eni-500/50 rounded-full my-2" />

                {/* Bloc 2 */}
                <p className="text-gray-800 leading-relaxed">
                  Pendant 24 heures de coding intensif (anciennement 48h), les
                  participants travaillent en équipe sur un défi technologique,
                  préparent leur démonstration et défendent leur projet devant
                  des jurys. Entre attente, pression et montée d’adrénaline au
                  moment de la présentation, ils vivent une expérience proche du
                  quotidien professionnel qu’ils ont choisi.
                </p>
          

                {/* Mini callout optionnel */}
                <div className="mt-4 inline-flex flex-wrap items-center gap-2 bg-eni-500/5 border border-eni-500/30 rounded-2xl px-4 py-3">
                  <span className="text-xs font-semibold uppercase tracking-wide text-eni-700">
                    Ouvert à tous les niveaux
                  </span>
                  <span className="text-xs text-gray-700">
                    Débutants, avancés, web, réseaux… tant que la passion est là.
                  </span>
                </div>
              </div>
            </div>

            {/* Colonne images : 1 grande 16:9 + mosaïque de 3 images */}
            <div className="space-y-6">

  {/* 3 images même taille */}
  <div className="grid grid-cols-3 gap-4">
    {[devhuntImg1, devhuntImg2, devhuntImg3].map((img, i) => (
      <div
        key={i}
        className="bg-card rounded-2xl shadow-lg border border-eni-500/15 overflow-hidden"
      >
        <div
          className="relative w-full h-48 md:h-48"
        >
          <Image
            src={img}
            alt={`Photo Devhunt ${i + 1}`}
            fill
            className="object-cover"
          />
        </div>
      </div>
    ))}
  </div>

</div>

          </div>
        </div>
      </section>


      
      
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-eni-300">
        <div className="max-w-7xl mx-40">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Prix
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {events.map((event, idx) => (
              <div
                key={idx}
                className="bg-card rounded-2xl overflow-hidden border border-gray-700 hover:shadow-2xl transition-all group"
              >
                {/* Images */}
                <div className="flex gap-2 p-4">
                  <div className="relative w-2/3 h-48 md:h-56 rounded-xl overflow-hidden">
                    <Image
                      src={event.images[0]}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative w-1/3 h-48 md:h-56 rounded-xl overflow-hidden">
                    <Image
                      src={event.images[1]}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Texte */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <span className="text-sm uppercase tracking-wide text-primary font-semibold mb-3 block">
                    {event.category}
                  </span>
                  <p className="text-gray-700 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-40">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center flex items-center justify-center">
            Nos Clubs <PuzzleIcon className="ms-15" size={50} />
          </h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            Des clubs actifs où vous pouvez trouver votre communauté et
            développer vos passions.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clubs.map((club) => (
              <Link key={club.id} href={`${club.lien}`}>
                <div className="h-full group bg-card rounded-lg overflow-hidden border border-border hover:border-primary shadow-lg hover:shadow-2xl transition-all cursor-pointer">
                  <div className="bg-gradient-to-br from-eni-500/20 to-eni-500/20 h-32 flex items-center justify-center text-5xl">
                    <Image
                      src={club.image}
                      alt="Université ENI"
                      priority
                      className="object-cover h-full "
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold group-hover:text-primary transition">
                          {club.name}
                        </h3>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded inline-block mt-2">
                          {club.category}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                      {club.description}
                    </p>
                    <div className="space-y-2 text-sm">
                      {/* <div className="flex items-center gap-2 text-gray-700">
                        <Users className="w-4 h-4" />
                        <span>{club.members} membres</span>
                      </div> */}
                      {/* <div className="text-gray-700">
                        Président: <span className="font-semibold">{club.president}</span>
                      </div> */}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-20 bg-eni-300 rounded-lg p-8 border border-border">
            <h2 className="text-2xl font-bold mb-4">
              Pourquoi rejoindre un club ?
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                ✓ Approfondir vos connaissances dans un domaine spécifique
              </li>
              <li>✓ Réseauter avec des étudiants partageant vos intérêts</li>
              <li>✓ Participez à des compétitions et hackathons</li>
              <li>
                ✓ Développer votre portfolio et expérience professionnelle
              </li>
              <li>
                ✓ Rencontrer des intervenants et professionnels du secteur
              </li>
              <li>
                ✓ Améliorer vos compétences en travail d'équipe et leadership
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {/* <Temoignage/> */}

      {/* CTA */}
      {/* <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Rejoignez notre communauté</h2>
          <p className="text-lg text-white/90 mb-8">
            Découvrez comment les clubs et activités enrichissent l'expérience étudiante à l'ENI.
          </p>
          <a
            href="https://concours.eni.mg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-eni-900 font-bold rounded-lg hover:bg-white/90 transition-all transform hover:scale-105"
          >
            S'inscrire Maintenant
          </a>
        </div>
      </section> */}

      <Footer />
    </main>
  );
}
