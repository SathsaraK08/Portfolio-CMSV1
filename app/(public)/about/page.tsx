"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, MapPin, Calendar, Code, Palette, Zap } from "lucide-react"

async function getSkills() {
  try {
    const response = await fetch(`${process.env.NEXTAUTH_URL}/api/public/skills`, {
      next: { revalidate: 300 } // Cache for 5 minutes
    })
    if (response.ok) {
      return await response.json()
    }
  } catch (error) {
    console.error('Error fetching skills:', error)
  }
  return []
}

export default async function AboutPage() {
  const skills = await getSkills()

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-blue-950">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <motion.div 
            className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center"
            initial="initial"
            animate="animate"
            variants={stagger}
          >
            {/* Text Content */}
            <motion.div className="space-y-8" variants={fadeInUp}>
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
                  About <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Me</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
                  Full Stack Developer & UI/UX Enthusiast
                </p>
              </div>

              <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  I'm a passionate full stack developer with over 3 years of experience crafting digital experiences 
                  that combine beautiful design with robust functionality. My journey in tech started with a curiosity 
                  about how things work, which evolved into a love for creating solutions that make a difference.
                </p>
                <p>
                  I specialize in modern web technologies including React, Next.js, TypeScript, and Node.js. 
                  I believe in writing clean, maintainable code and creating user experiences that are both 
                  intuitive and delightful.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Location</p>
                    <p className="text-sm text-gray-500">San Francisco, CA</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Experience</p>
                    <p className="text-sm text-gray-500">3+ Years</p>
                  </div>
                </div>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-200">
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </Button>
            </motion.div>

            {/* Developer Portrait */}
            <motion.div className="relative" variants={fadeInUp}>
              <div className="relative w-full max-w-md mx-auto">
                {/* Main Image Container */}
                <div className="relative w-80 h-80 mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-3xl rotate-6"></div>
                  <div className="relative w-full h-full bg-gray-200 dark:bg-gray-800 rounded-3xl overflow-hidden border-4 border-white dark:border-gray-900 shadow-2xl">
                    {/* Placeholder for developer photo */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                      <div className="text-6xl font-bold text-gray-400 dark:text-gray-600">AM</div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <motion.div 
                  className="absolute -top-4 -right-4 w-16 h-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg flex items-center justify-center"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Code className="w-8 h-8 text-blue-600" />
                </motion.div>

                <motion.div 
                  className="absolute -bottom-4 -left-4 w-16 h-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg flex items-center justify-center"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Palette className="w-8 h-8 text-purple-600" />
                </motion.div>

                <motion.div 
                  className="absolute top-1/2 -right-8 w-12 h-12 bg-white dark:bg-gray-900 rounded-xl shadow-lg flex items-center justify-center"
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                >
                  <Zap className="w-6 h-6 text-yellow-600" />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Skills & Expertise
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Technologies I work with and my proficiency levels
              </p>
            </motion.div>

            <motion.div 
              className="space-y-8"
              initial="initial"
              whileInView="animate"
              variants={stagger}
              viewport={{ once: true }}
            >
              {skills.length > 0 ? (
                skills.map((skill: any, index: number) => (
                  <motion.div 
                    key={skill.id} 
                    className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800"
                    variants={fadeInUp}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl flex items-center justify-center">
                          <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg"></div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{skill.name}</h3>
                          {skill.category && (
                            <Badge variant="secondary" className="mt-1">{skill.category}</Badge>
                          )}
                        </div>
                      </div>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{skill.level}%</span>
                    </div>
                    
                    <div className="relative">
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <motion.div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div 
                  className="text-center py-16"
                  variants={fadeInUp}
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Code className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Skills coming soon</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Skills will be displayed here once added through the admin panel.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                What Drives Me
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                The principles that guide my work and approach to development
              </p>
            </motion.div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              initial="initial"
              whileInView="animate"
              variants={stagger}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center"
                variants={fadeInUp}
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Code className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Clean Code</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Writing maintainable, scalable code that stands the test of time and team collaboration.
                </p>
              </motion.div>

              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center"
                variants={fadeInUp}
              >
                <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Palette className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">User-Centric Design</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Creating intuitive interfaces that prioritize user experience and accessibility.
                </p>
              </motion.div>

              <motion.div 
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center"
                variants={fadeInUp}
              >
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Performance</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Optimizing applications for speed, efficiency, and seamless user interactions.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
