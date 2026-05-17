"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

const Login: React.FC = () => {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const correctUsername = "admin"
    const correctPassword = "1234"

    if (username === correctUsername && password === correctPassword) {
      setError("")
      router.push("/admin")
    } else {
      setError("Nom d’utilisateur ou mot de passe incorrect.")
    }
  }

  const goHome = () => {
    router.push("/") // redirige vers la page d’accueil
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-10% to-blue-400">
      <div className="relative flex flex-col bg-white p-10 rounded-2xl shadow-sm w-96">
        
        {/* 🌿 Bouton Retour à l’accueil */}
        <button
          onClick={goHome}
          className="absolute top-4 right-4 text-gray-400 text-sm hover:text-blue-500 transition-colors cursor-pointer"
          aria-label="Retour à l'accueil"
        >
          ← Accueil
        </button>

        <h1 className="text-xl font-bold text-center mb-2.5">Bienvenue à nouveau !</h1>
        <p className="text-center text-sm font-light italic text-gray-500 mb-6">
          Vous nous avez manqué ! Veuillez entrer vos informations.
        </p>

        <form className="mt-4" onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">
              Nom d’utilisateur
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full border border-gray-200 rounded-md p-2"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full border border-gray-200 rounded-md p-2"
            />
          </div>

          <div className="mb-10 flex justify-between mx-3">
            <div className="flex items-center justify-center">
              <input type="checkbox" id="check" />
              <label htmlFor="check" className="ms-2 text-gray-400 text-xs font-light">
                Se souvenir de moi
              </label>
            </div>
            <a href="#" className="text-xs font-light text-blue-400 hover:underline">
              Mot de passe oublié ?
            </a>
          </div>

          {error && <p className="text-red-500 text-sm text-center mb-3">{error}</p>}

          <div className="flex flex-col">
            <button
              type="submit"
              className="w-full bg-blue-400 text-white p-2 rounded-md mb-3 hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Se connecter
            </button>
            <p className="text-end mx-3 text-xs font-light text-blue-400 hover:underline">
              Pas encore de compte ?
              <a className="ms-1" href="#">
                S’inscrire
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login
