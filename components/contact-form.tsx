"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { z } from "zod"
import { contactFormSchema } from "@/lib/validations/contact"

type FormState = "idle" | "loading" | "success" | "error"

interface FormData {
  nom: string
  email: string
  sujet: string
  message: string
}

const initialFormData: FormData = {
  nom: "",
  email: "",
  sujet: "",
  message: "",
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [state, setState] = useState<FormState>("idle")

  const validateForm = (): boolean => {
    try {
      contactFormSchema.parse(formData)
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {}
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message
          }
        })
        setErrors(newErrors)
      }
      return false
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setState("loading")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi")
      }

      setState("success")
      setFormData(initialFormData)

      setTimeout(() => {
        setState("idle")
      }, 5000)
    } catch (error) {
      console.error("Erreur:", error)
      setState("error")

      setTimeout(() => {
        setState("idle")
      }, 5000)
    }
  }

  return (
    <div className="relative">
      {/* Surface principale (carte) */}
      <div className="bg-card rounded-2xl p-6 sm:p-8 border border-eni-700/60 shadow-xl relative overflow-hidden">
        {/* Barre d'accent en haut (Material, primaire ENI) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 " />

        {/* En-tête du formulaire */}
        <div className="mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground text-eni-800">
            Nous contacter
          </h2>
          <p className="mt-1 text-sm text-foreground/70">
            Une question, une collaboration ou une remarque ? Écrivez-nous via ce formulaire.
          </p>
        </div>

        {/* Success Message */}
        {state === "success" && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-top-2 shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-emerald-900">Merci !</h3>
              <p className="text-sm text-emerald-800 mt-1">
                Votre message a été envoyé avec succès. Nous vous répondrons bientôt.
              </p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {state === "error" && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3 items-start animate-in fade-in slide-in-from-top-2 shadow-sm">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900">Erreur</h3>
              <p className="text-sm text-red-800 mt-1">
                Une erreur s&apos;est produite. Veuillez réessayer.
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Nom */}
          <div className="relative group">
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              className={`peer w-full px-4 pt-6 pb-2 rounded-t-md bg-background/40 border-b-2 transition-all duration-200 focus:outline-none focus:bg-background ${
                errors.nom
                  ? "border-destructive focus:border-destructive"
                  : "border-eni-400/70 focus:border-eni-500"
              }`}
              placeholder=" "
            />
            <label className="absolute left-4 top-2 text-xs text-foreground/80 tracking-wide uppercase transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[13px] peer-placeholder-shown:uppercase peer-focus:top-2 peer-focus:text-[11px] peer-focus:translate-y-0 peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold">
              Nom complet
            </label>
            {errors.nom && <p className="text-xs text-destructive mt-2">{errors.nom}</p>}
          </div>

          {/* Email */}
          <div className="relative group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`peer w-full px-4 pt-6 pb-2 rounded-t-md bg-background/40 border-b-2 transition-all duration-200 focus:outline-none focus:bg-background ${
                errors.email
                  ? "border-destructive focus:border-destructive"
                  : "border-eni-400/70 focus:border-eni-500"
              }`}
              placeholder=" "
            />
            <label className="absolute left-4 top-2 text-xs text-foreground/80 tracking-wide uppercase transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[13px] peer-placeholder-shown:uppercase peer-focus:top-2 peer-focus:text-[11px] peer-focus:translate-y-0 peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold">
              Adresse email
            </label>
            {errors.email && <p className="text-xs text-destructive mt-2">{errors.email}</p>}
          </div>

          {/* Sujet */}
          <div className="relative group">
            <input
              type="text"
              name="sujet"
              value={formData.sujet}
              onChange={handleChange}
              className={`peer w-full px-4 pt-6 pb-2 rounded-t-md bg-background/40 border-b-2 transition-all duration-200 focus:outline-none focus:bg-background ${
                errors.sujet
                  ? "border-destructive focus:border-destructive"
                  : "border-eni-400/70 focus:border-eni-500"
              }`}
              placeholder=" "
            />
            <label className="absolute left-4 top-2 text-xs text-foreground/80 tracking-wide uppercase transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-[13px] peer-placeholder-shown:uppercase peer-focus:top-2 peer-focus:text-[11px] peer-focus:translate-y-0 peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold">
              Sujet
            </label>
            {errors.sujet && <p className="text-xs text-destructive mt-2">{errors.sujet}</p>}
          </div>

          {/* Message */}
          <div className="relative group">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className={`peer w-full px-4 pt-6 pb-2 bg-background/40 border-b-2 transition-all duration-200 focus:outline-none focus:bg-background resize-none rounded-t-md ${
                errors.message
                  ? "border-destructive focus:border-destructive"
                  : "border-eni-400/70 focus:border-eni-500"
              }`}
              placeholder=" "
            />
            <label className="absolute left-4 top-2 text-xs text-foreground/80 tracking-wide uppercase transition-all duration-200 peer-placeholder-shown:top-6 peer-placeholder-shown:text-[13px] peer-placeholder-shown:uppercase peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-semibold peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold">
              Message
            </label>
            {errors.message && <p className="text-xs text-destructive mt-2">{errors.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={state === "loading"}
            className="w-full h-12 mt-6 font-semibold bg-eni-600 text-white hover:bg-eni-700 hover:shadow-lg transition-all disabled:opacity-80 disabled:cursor-not-allowed"
          >
            {state === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              "Envoyer le message"
            )}
          </Button>
        </form>
      </div>
    </div>
  )
}
