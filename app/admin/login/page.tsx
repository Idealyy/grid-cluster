"use client"

import React, { useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // TODO: Replace this mock with a real API call to authenticate.
    // Example:
    // const res = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) })
    // const data = await res.json()
    // localStorage.setItem('access_token', data.access_token)

    // For now we set a demo token so admin routes are accessible.
    setTimeout(() => {
      localStorage.setItem("access_token", "demo-token")
      setLoading(false)
      router.replace("/admin")
    }, 700)
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-200 via-10% to-blue-400">
      <div className="flex flex-col bg-white p-10 rounded-2xl shadow-sm w-96">
        <h1 className="text-xl font-bold text-center mb-2.5">Connexion Admin</h1>
        <p className=" text-center text-sm font-light italic text-gray-500 mb-6">Veuillez vous connecter pour accéder à l'espace admin</p>
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-4">
            <label htmlFor="username" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">Identifiant</label>
            <input value={username} onChange={e => setUsername(e.target.value)} type="text" id="username" className="mt-1 block w-full border border-gray-200 rounded-md p-2" />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">Mot de passe</label>
            <input value={password} onChange={e => setPassword(e.target.value)} type="password" id="password" className="mt-1 block w-full border border-gray-200 rounded-md p-2" />
          </div>
          <div className="flex flex-col">
            <button disabled={loading} type="submit" className="w-full bg-blue-400 text-white p-2 rounded-md mb-3">{loading ? 'Connexion...' : 'Se connecter'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
