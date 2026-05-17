import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image";
import logo from "../assets/logo/logowb.png";


export function Footer() {
  return (
    <footer className="bg-gradient-to-r from-eni-500 via-eni-700 to-eni-500 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="hidden md:flex items-center  justify-center bg-white p-0 rounded-lg">
            <Image
              src={logo}
              alt="Université ENI"
              priority
              className="object-cover h-33 w-auto rounded-full "
            />

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-accent transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/formation" className="hover:text-accent transition">
                  Formation
                </Link>
              </li>
              <li>
                <Link href="/actualite" className="hover:text-accent transition">
                  Actualité
                </Link>
              </li>
              <li>
                <Link href="/direction" className="hover:text-accent transition">
                  Direction
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contact@eni.mg</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+261 34 05 733 36</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Fianarantsoa, Madagascar</span>
              </div>
            </div>
          </div>

          {/* Concours */}
          <div>
            <h4 className="font-bold mb-4">Concours</h4>
            <a
              href="https://concours.eni.mg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-white text-eni-900 rounded-lg font-bold hover:bg-white/90 transition"
            >
              Accéder aux concours
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>&copy; 2025 ENI - Ecole Nationale d'Informatique. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
