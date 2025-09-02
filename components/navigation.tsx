"use client"

import Link from "next/link"
import { useSession } from "next-auth/react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export function Navigation() {
  const { data: session } = useSession()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [siteTitle, setSiteTitle] = useState("Alex Morgan")

  // Fetch site title from homepage settings
  useEffect(() => {
    const fetchSiteTitle = async () => {
      try {
        const response = await fetch('/api/public/homepage-settings')
        if (response.ok) {
          const data = await response.json()
          setSiteTitle(data.profileName || "Alex Morgan")
        }
      } catch (error) {
        console.error('Failed to fetch site title:', error)
      }
    }
    fetchSiteTitle()
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/education", label: "Education" },
    { href: "/certificates", label: "Certificates" },
    { href: "/contact", label: "Contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-200/20 dark:border-gray-800/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {siteTitle}
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${
                  pathname === item.href
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {pathname !== item.href && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
                {pathname !== item.href && (
                  <div className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                )}
              </Link>
            ))}
            
            {session?.user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${
                  pathname.startsWith("/admin")
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25"
                    : "text-purple-600 dark:text-purple-400 hover:text-purple-600 dark:hover:text-purple-400"
                }`}
              >
                <span className="relative z-10">Admin</span>
                {!pathname.startsWith("/admin") && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
                {!pathname.startsWith("/admin") && (
                  <div className="absolute inset-0 bg-purple-50 dark:bg-purple-900/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                )}
              </Link>
            )}

            {/* Theme Toggle */}
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <motion.div whileTap={{ scale: 0.95 }}>
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden relative z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <motion.div
                animate={mobileMenuOpen ? { rotate: 180 } : { rotate: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Menu className="h-5 w-5" />
              </motion.div>
            </Button>
          </motion.div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          className="md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 shadow-lg z-40"
          initial={{ opacity: 0, y: -20 }}
          animate={mobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          style={{ display: mobileMenuOpen ? 'block' : 'none' }}
        >
          <div className="px-4 py-6 space-y-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={mobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    pathname === item.href
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            
            {session?.user?.role === 'ADMIN' && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={mobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.3, delay: navItems.length * 0.1 }}
              >
                <Link
                  href="/admin"
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    pathname.startsWith("/admin")
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                      : "text-purple-600 dark:text-purple-400 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Admin
                </Link>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </nav>
  )
}
