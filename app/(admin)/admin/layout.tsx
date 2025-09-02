"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { signOut } from "next-auth/react"
import {
  LayoutDashboard,
  Briefcase,
  GraduationCap,
  Award,
  MessageSquare,
  Settings,
  LogOut,
  Zap,
  Home,
  User,
  ExternalLink
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Homepage", href: "/admin/homepage", icon: Home },
  { name: "About", href: "/admin/about", icon: User },
  { name: "Skills", href: "/admin/skills", icon: Zap },
  { name: "Projects", href: "/admin/projects", icon: Briefcase },
  { name: "Education", href: "/admin/education", icon: GraduationCap },
  { name: "Certificates", href: "/admin/certificates", icon: Award },
  { name: "Messages", href: "/admin/messages", icon: MessageSquare },
  { name: "Footer", href: "/admin/footer", icon: Settings },
]

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    
    if (!session) {
      router.push("/login")
      return
    }
    
    if (session.user.role !== "ADMIN") {
      router.push("/")
      return
    }
  }, [session, status, router])

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!session || session.user.role !== "ADMIN") {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white dark:bg-gray-800 shadow-sm">
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Admin CMS
            </h2>
          </div>
          <nav className="mt-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-6 py-3 text-sm font-medium transition-all duration-300 border-r-2 ${
                  router.pathname === item.href
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border-blue-500 dark:from-blue-900/20 dark:to-purple-900/20 dark:text-blue-400"
                    : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 dark:text-gray-300 dark:hover:bg-gradient-to-r dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 dark:hover:text-blue-400 border-transparent hover:border-blue-500"
                }`}
              >
                <item.icon className="mr-3 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span className="group-hover:translate-x-1 transition-transform duration-300">
                  {item.name}
                </span>
              </Link>
            ))}
          </nav>
          <div className="absolute bottom-0 w-64 p-6 space-y-3">
            <Link href="/" target="_blank" rel="noopener noreferrer">
              <Button
                variant="outline"
                className="w-full bg-gradient-to-r from-blue-50 to-purple-50 hover:from-blue-100 hover:to-purple-100 border-blue-200 hover:border-blue-300 text-blue-700 hover:text-blue-800 dark:from-blue-900/20 dark:to-purple-900/20 dark:hover:from-blue-900/30 dark:hover:to-purple-900/30 dark:border-blue-700 dark:hover:border-blue-600 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                Preview Site
              </Button>
            </Link>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => signOut({ callbackUrl: "/" })}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign out
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1">
          <header className="bg-white dark:bg-gray-800 shadow-sm">
            <div className="px-6 py-4">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Portfolio CMS
                </h1>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Welcome, {session.user.name || session.user.email}
                  </span>
                </div>
              </div>
            </div>
          </header>
          <main className="p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
