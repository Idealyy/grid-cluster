"use client";
import { useEffect, useRef } from "react";

import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import Page from "../app/actualite/page";
import { Footer } from "@/components/footer";
import { ChevronLeft, ChevronRight } from "lucide-react";


import Image from "next/image";
import img1 from "../styles/img1.jpg";
import img2 from "../styles/img2.jpg";
import img3 from "../styles/img3.png";
import img4 from "../styles/img4.jpg";
import img5 from "../styles/img5.jpg";
import img6 from "../styles/img6.jpg";
import img7 from "../styles/img7.jpg";
import img8 from "../styles/img8.jpg";
import img9 from "../styles/img9.jpg";
import { ContactForm } from "@/components/contact-form";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

export default function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
  const scrollContainer = scrollRef.current;
  if (!scrollContainer) return;

  let animationFrameId: number;
  
  const scroll = () => {
    if (scrollContainer) {
      scrollContainer.scrollLeft += 1; // Ajustez la vitesse ici
      
      // Quand on arrive à la moitié (fin de la première série), revenir au début
      const maxScroll = scrollContainer.scrollWidth / 2;
      if (scrollContainer.scrollLeft >= maxScroll) {
        scrollContainer.scrollLeft = 0;
      }
      
      animationFrameId = requestAnimationFrame(scroll);
    }
  };

  animationFrameId = requestAnimationFrame(scroll);

  // Pause au survol
  const handleMouseEnter = () => cancelAnimationFrame(animationFrameId);
  const handleMouseLeave = () => {
    animationFrameId = requestAnimationFrame(scroll);
  };

  scrollContainer.addEventListener('mouseenter', handleMouseEnter);
  scrollContainer.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    cancelAnimationFrame(animationFrameId);
    scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
    scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
  };
}, []);
  
  return (
    <main>
      <Navigation />
      <Hero />
      <Page />
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-eni-500 via-eni-700 to-eni-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à rejoindre l'ENI ?{" "}
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Consultez nos programmes, rencontrez nos équipes et postulez dès
            maintenant.
          </p>
          <a
            href="https://concours.eni.mg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-eni-900 font-bold rounded-lg hover:bg-white/90 transition-all transform hover:scale-105"
          >
            Participer aux concours
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="partenariat" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-sans text-center mb-10 text-green-500">
            Partenaires
          </h2>
          <div className="w-full overflow-hidden">
            <div className="relative w-full ">
              {/* Conteneur scrollable */}
              <div
                ref={scrollRef}
                className="flex overflow-x-auto gap-4 no-scrollbar"
                style={{ scrollBehavior: 'auto' }}
              >
                {/* Première série d'images */}
                {images.map((src, i) => (
                  <div key={`first-${i}`} className="shrink-0 flex items-center justify-center w-48 h-48">
                    <Image
                      src={src}
                      alt={`Image ${i + 1}`}
                      className="rounded-xl object-cover shadow-md"
                      width={150}
                      height={150}
                    />
                  </div>
                ))}
                {/* Duplication pour l'effet infini */}
                {images.map((src, i) => (
                  <div key={`second-${i}`} className="shrink-0 flex items-center justify-center w-48 h-48">
                    <Image
                      src={src}
                      alt={`Image ${i + 1}`}
                      className="rounded-xl object-cover shadow-md"
                      width={150}
                      height={150}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* contact form Section */}
      <section>
        <div className="container mx-auto px-4 py-12 sm:py-20 lg:py-24 bg-white">
          <div className="max-w-2xl mx-auto">
            <div className="mb-12 text-center">
              <h1 className="text-2xl md:text-3xl font-bold mb-4">Besoin d’informations supplémentaires ?</h1>
              <p className="text-lg text-muted-foreground">
                Notre équipe se tient à votre disposition. Veuillez soumettre votre demande via ce formulaire.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}
