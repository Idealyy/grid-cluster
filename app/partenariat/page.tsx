import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Building2, Handshake, TrendingUp, Users } from "lucide-react"

export default function PartenariatPage() {
  const partners = [
    {
      id: 1,
      name: "Lorem Ipsum Corp",
      category: "Lorem",
      type: "Gold Partner",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      logo: "🏢",
      services: ["Lorem", "Ipsum", "Dolor", "Sit"],
    },
    {
      id: 2,
      name: "Dolor Sit Sarl",
      category: "Amet",
      type: "Silver Partner",
      description: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      logo: "💻",
      services: ["Consectetur", "Adipiscing", "Elit"],
    },
    {
      id: 3,
      name: "Cloud Ipsum Africa",
      category: "Lorem",
      type: "Gold Partner",
      description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      logo: "☁️",
      services: ["Exercitation", "Ullamco", "Laboris"],
    },
    {
      id: 4,
      name: "Data Lorem Pro",
      category: "Dolor",
      type: "Silver Partner",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
      logo: "📊",
      services: ["Reprehenderit", "Voluptate", "Cillum"],
    },
    {
      id: 5,
      name: "Secure Lorem",
      category: "Ipsum",
      type: "Partner",
      description: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      logo: "🔒",
      services: ["Cupidatat", "Non", "Proident"],
    },
    {
      id: 6,
      name: "StartUp Ipsum MG",
      category: "Lorem",
      type: "Partner",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.",
      logo: "🚀",
      services: ["Lorem", "Ipsum", "Dolor"],
    },
    {
      id: 7,
      name: "University Lorem Paris",
      category: "Dolor",
      type: "Partner",
      description: "Tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
      logo: "🎓",
      services: ["Labore", "Dolore", "Magna"],
    },
    {
      id: 8,
      name: "International Lorem Foundation",
      category: "Ipsum",
      type: "Partner",
      description: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      logo: "🌍",
      services: ["Exercitation", "Ullamco", "Aliquip"],
    },
  ]

  const benefitCategories = [
    {
      title: "Lorem Ipsum",
      benefits: [
        "Lorem ipsum dolor sit amet",
        "Consectetur adipiscing elit",
        "Sed do eiusmod tempor",
        "Incididunt ut labore et dolore",
        "Magna aliqua ut enim ad",
      ],
      icon: "👨‍🎓",
    },
    {
      title: "Dolor Sit Amet",
      benefits: [
        "Lorem ipsum dolor sit amet",
        "Consectetur adipiscing elit",
        "Sed do eiusmod tempor",
        "Incididunt ut labore et dolore",
        "Magna aliqua ut enim ad",
      ],
      icon: "🏫",
    },
    {
      title: "Consectetur Adipiscing",
      benefits: [
        "Lorem ipsum dolor sit amet",
        "Consectetur adipiscing elit",
        "Sed do eiusmod tempor",
        "Incididunt ut labore et dolore",
        "Magna aliqua ut enim ad",
      ],
      icon: "🤝",
    },
  ]

  const partnershipTypes = [
    {
      name: "Gold Partner",
      perks: [
        "Lorem ipsum dolor",
        "Sit amet consectetur",
        "Adipiscing elit sed",
        "Do eiusmod tempor",
        "Incididunt ut labore",
      ],
      icon: "👑",
    },
    {
      name: "Silver Partner",
      perks: [
        "Lorem ipsum dolor",
        "Sit amet consectetur",
        "Adipiscing elit sed",
        "Do eiusmod tempor",
      ],
      icon: "⭐",
    },
    {
      name: "Partner",
      perks: ["Lorem ipsum", "Dolor sit", "Amet consectetur"],
      icon: "🤝",
    },
  ]
  
  const testimonials = [
    {
      name: "Lorem Ipsum",
      role: "Dolor Sit",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
      image: "👨‍🎓",
    },
    {
      name: "Dolor Sit",
      role: "Amet Consectetur",
      text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
      image: "👩‍🎓",
    },
    {
      name: "Consectetur Adipiscing",
      role: "Elit Sed",
      text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      image: "👨‍💼",
    },
  ]

  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Lorem Ipsum</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">Lorem Ipsum Partners</h2>
          <p className="text-center text-gray-700 mb-16 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all p-6 cursor-pointer group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition transform">{partner.logo}</div>
                <h3 className="font-bold mb-1 group-hover:text-primary transition">{partner.name}</h3>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">{partner.type}</span>
                  <span className="text-xs text-gray-700">{partner.category}</span>
                </div>
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">{partner.description}</p>
                <div className="flex flex-wrap gap-1">
                  {partner.services.slice(0, 2).map((service, idx) => (
                    <span key={idx} className="text-xs bg-secondary text-foreground px-2 py-1 rounded">
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Lorem Ipsum Benefits</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {benefitCategories.map((category, idx) => (
              <div key={idx} className="bg-card rounded-lg p-8 border border-border">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-bold mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.benefits.map((benefit, bidx) => (
                    <li key={bidx} className="flex gap-3">
                      <span className="text-primary font-bold flex-shrink-0">✓</span>
                      <span className="text-gray-700 text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner with ENI */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Lorem Ipsum Why Partner</h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold mb-2">Lorem</h4>
              <p className="text-sm text-gray-700">Lorem ipsum dolor sit amet.</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold mb-2">Ipsum</h4>
              <p className="text-sm text-gray-700">Consectetur adipiscing elit.</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <Building2 className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold mb-2">Dolor</h4>
              <p className="text-sm text-gray-700">Sed do eiusmod tempor incididunt.</p>
            </div>
            <div className="bg-card rounded-lg p-6 border border-border text-center">
              <Handshake className="w-8 h-8 text-primary mx-auto mb-4" />
              <h4 className="font-bold mb-2">Sit Amet</h4>
              <p className="text-sm text-gray-700">Labore et dolore magna aliqua.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Lorem Ipsum Testimonials</h2>
              
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testi, idx) => (
              <div key={idx} className="bg-card rounded-lg p-8 border border-border hover:border-primary transition">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testi.image}</div>
                  <div>
                    <h4 className="font-bold">{testi.name}</h4>
                    <p className="text-sm text-gray-700">{testi.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testi.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
