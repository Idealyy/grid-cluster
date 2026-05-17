'use client'

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react"
import { useEffect, useState } from "react";
import { Actualite } from "@/types/actualite";
import { actualiteService } from "@/services/actualiteService";
import { useParams } from "next/navigation"
import api from "@/api/axiosInstance"
import { imageService } from "@/services/imageServices"


export default function ActualiteDetailPage() {
  const { id } = useParams();

  const [actualite, setActualite] = useState<Actualite>();
  useEffect(() => {
    const fetchActualites = async () => {
      if (!id) return;
      const actu = (await actualiteService.getActualiteById(id.toString())).actu;
      setActualite(actu);
    };
    fetchActualites();
  }, [id]);
  const handleDownloadImage = (id: number | string) => {
    window.open(`${api.defaults.baseURL}/images/${id}/download/`, '_blank');
  };

  return (
    <main>
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 text-gray-700">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/actualite"
            className="inline-flex text-sm items-center gap-2 mb-6 transition bg-white rounded-full px-2 text-eni-900 hover:bg-white/80"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux actualités
          </Link>
          <h3 className="text-3xl md:text-3xl font-bold mb-6">Titre : {actualite?.titre}</h3>
          <div className="flex items-center gap-4 flex-wrap text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {actualite?.updated_at ? new Date(actualite.updated_at).toLocaleDateString("fr-FR") : ''}
            </span>
          </div>
        </div>
      </section>
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-invert max-w-none mb-12">
            <div className="md:flex md:items-start space-x-3">
              <h1>Description :</h1>
              <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-wrap">
                {actualite?.description}
              </p>
            </div>
            {actualite && (
              <div className="w-1/2">
                <button
                  aria-label="Afficher l'image"
                  className="relative group w-full flex items-center justify-center bg-dark overflow-hidden rounded-md border-2 border-gray-700"
                  onClick={() => handleDownloadImage(actualite.image_id)}
                >
                  <img
                    src={`${api.defaults.baseURL}/images/${actualite.image_id}/download/`}
                    alt={actualite.titre}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                  />

                  {/* Overlay mask shown when hovering over the button */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-black/0 transition-colors duration-300 ease-out group-hover:bg-black/40"
                  />
                </button>
              </div>
            )}
          </div>
        </div>

      </section>

      <Footer />
    </main>
  )
}
