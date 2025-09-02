"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

interface HomepageSettings {
  profileName: string
  profileInitials: string
  heroTitle: string
  heroSubtitle: string
  heroDescription: string
  aboutSection: string
  profileImage?: string
  resumeUrl?: string
  showStats: boolean
  statsProjects: number
  statsExperience: number
  statsClients: number
  statsTech: number
  ctaPrimary: string
  ctaSecondary: string
}

export default function HomePage() {
  const [settings, setSettings] = useState<HomepageSettings | null>(null)

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch('/api/public/homepage-settings', {
          next: { revalidate: 60 } // Cache for 60 seconds
        })
        if (response.ok) {
          const data = await response.json()
          setSettings(data)
        }
      } catch (error) {
        console.error('Error fetching homepage settings:', error)
      }
    }
    fetchSettings()
  }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            {/* Profile Image */}
            <motion.div 
              className="relative w-32 h-32 mx-auto mb-8"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring" }}
            >
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1">
                {settings?.profileImage ? (
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <Image
                      src={settings.profileImage}
                      alt="Profile"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-4xl font-bold text-gray-600 dark:text-gray-300">
                    {settings?.profileInitials || "AM"}
                  </div>
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-gray-950"></div>
            </motion.div>

            {/* Hero Text */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                <span className="block">Hi, I'm</span>
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                  {settings?.profileName || "Alex Morgan"}
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-400 font-medium">
                {settings?.heroSubtitle || "Full Stack Developer & UI/UX Enthusiast"}
              </p>
              <p className="text-lg text-gray-500 dark:text-gray-500 max-w-2xl mx-auto leading-relaxed">
                {settings?.heroDescription || "Crafting digital experiences with modern technologies. Passionate about creating scalable solutions that make a difference."}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link href="/projects">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                  <ArrowRight className="w-5 h-5 mr-2" />
                  {settings?.ctaPrimary || "View Projects"}
                </Button>
              </Link>
              {settings?.resumeUrl ? (
                <a href={settings.resumeUrl} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="px-8 py-3 rounded-full font-medium border-2 hover:bg-blue-50 dark:hover:bg-blue-950">
                    <Download className="w-5 h-5 mr-2" />
                    {settings?.ctaSecondary || "Download Resume"}
                  </Button>
                </a>
              ) : (
                <Button size="lg" variant="outline" className="px-8 py-3 rounded-full font-medium border-2 hover:bg-blue-50 dark:hover:bg-blue-950">
                  <Download className="w-5 h-5 mr-2" />
                  {settings?.ctaSecondary || "Download Resume"}
                </Button>
              )}
            </motion.div>

            {/* Stats */}
            {(settings?.showStats !== false) && (
              <motion.div 
                className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-16 max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-blue-600 dark:text-blue-400">
                    {settings?.statsProjects || 50}+
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400">
                    {settings?.statsExperience || 3}+
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Years Exp</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-green-600 dark:text-green-400">
                    {settings?.statsClients || 25}+
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-orange-600 dark:text-orange-400">
                    {settings?.statsTech || 15}+
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Technologies</div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Explore My Work</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover my journey through projects, education, and professional achievements
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Link href="/projects" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <div className="w-6 h-6 bg-blue-600 rounded"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Featured Projects</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  A showcase of my recent work, demonstrating expertise across various technologies and domains.
                </p>
              </div>
            </Link>

            <Link href="/education" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-purple-200 dark:hover:border-purple-800">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <div className="w-6 h-6 bg-purple-600 rounded"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Educational Journey</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  A comprehensive timeline of my academic achievements and professional development.
                </p>
              </div>
            </Link>

            <Link href="/certificates" className="group">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-green-200 dark:hover:border-green-800">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                  <div className="w-6 h-6 bg-green-600 rounded"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Professional Certificates</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Showcasing continuous learning and expertise through industry-recognized certifications.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
