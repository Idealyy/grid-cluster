"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import api from "../../api/axiosInstance"
import { BookCopy, Building, FormInputIcon, GraduationCap, Image, LayoutDashboard, Newspaper, Settings2, Award, User, Trophy, Book } from "lucide-react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [checking, setChecking] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [email, setEmail] = useState("admin@test.com")
  const [password, setPassword] = useState("admin123")
  const [loadingLogin, setLoadingLogin] = useState(false)
  const [loginError, setLoginError] = useState("")

  useEffect(() => {
    // Check for access token in localStorage. If missing, show login modal.
    const token = typeof window !== "undefined" ? localStorage.getItem("access_token") : null
    if (!token) {
      setShowModal(true)
      setChecking(false)
    } else {
      setShowModal(false)
      setChecking(false)
    }
  }, [])

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("access_token")
      // show login modal again
      setShowModal(true)
    }
  }

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoadingLogin(true)
    setLoginError("")
    try {
      const response = await api.post("/auth/login", { email, password })
      
      console.log(response);
      if (response.data.token) {
        localStorage.setItem("access_token", response.data.token)
        setShowModal(false)
        setLoadingLogin(false)
        setEmail("")
        setPassword("")
        setLoginError("")
        return
      } else {
        setLoginError("Email ou mot de passe incorrect")
        setLoadingLogin(false)
        return
      }
    } catch (error) {
      console.error("Login failed", error)
      setLoginError("Email ou mot de passe incorrect")
      setLoadingLogin(false)
      return
    }
  }

  const handleCancel = () => {
    // User cancelled login: go to home
    router.replace("/")
  }
  const menuItems = [
    { href: "/admin", icon: <LayoutDashboard />, label: "Tableau de bord" },
    { href: "/admin/actualites", icon: <Newspaper />, label: "Actualités" },
    { href: "/admin/enseignants", icon: <User />, label: "Enseignants" },
    { href: "/admin/formations", icon: <Book />, label: "Formations" },
    { href: "/admin/mentions", icon: <GraduationCap />, label: "Mentions" },
    { href: "/admin/parcours", icon: <BookCopy />, label: "Parcours" },
    { href: "/admin/clubs", icon: <Trophy />, label: "Clubs" },
    { href: "/admin/partenariats", icon: <Building />, label: "Partenariats" },
    { href: "/admin/prix", icon: <Award />, label: "Prix" },
    { href: "/admin/temoignages", icon: <FormInputIcon />, label: "Témoignages" },
    { href: "/admin/images", icon: <Image />, label: "Images" },
    { href: "/admin/admins", icon: <Settings2 />, label: "Administrateurs" },
  ]

  if (checking) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center text-gray-500">Vérification d'authentification...</div>
      </div>
    )
  }
  // If modal is visible, only render the modal (block access to admin UI)
  if (showModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="h-screen flex items-center justify-center bg-gradient-to-br from-eni-500 via-eni-700 to-eni-500 w-full">
          <div className="flex flex-col bg-white p-10 rounded-2xl shadow-sm w-96">
            <h1 className="text-xl font-bold text-center mb-2.5">Admin Login</h1>
            <form onSubmit={handleModalSubmit} className="mt-4">
              <div className="mb-4">
                <label htmlFor="admin-email" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">Email</label>
                <input id="admin-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-200 rounded-md p-2" />
              </div>
              <div className="mb-4">
                <label htmlFor="admin-password" className="ms-3 mb-1.5 block text-sm font-medium text-gray-700">Mot de passe</label>
                <input id="admin-password" type="password" required value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full border border-gray-200 rounded-md p-2" />
              </div>
              {loginError && <div className="text-sm text-red-600 mb-3">{loginError}</div>}
              
                <div className="flex items-center justify-between gap-2">
                  <button type="button" onClick={handleCancel} className="w-1/2 border border-gray-200 text-gray-700 p-2 rounded-md">Annuler</button>
                  <button disabled={loadingLogin} type="submit" className="w-1/2 bg-eni-700 text-white p-2 rounded-md">{loadingLogin ? 'Connexion...' : 'Se connecter'}</button>
                </div>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white text-gray-700 fixed left-0 top-0 h-screen overflow-y-auto rounded-lg  shadow-lg">
        <div className="p-6 border-b border-gray-700">
          <Link href="/admin" className="text-2xl font-bold">
            ENI Admin
          </Link>
        </div>
        <nav className="space-y-4 px-3 py-4">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-6 left-6 right-6 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full text-left bg-white/10 px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-300"
          >
            Se déconnecter
          </button>
          <Link href="/" className="w-full text-left bg-white/10 px-3 py-2 rounded-md text-sm text-gray-700 hover:bg-gray-300 ">
            ← Retour au site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 overflow-auto">{children}</main>
    </div>
  )
}
