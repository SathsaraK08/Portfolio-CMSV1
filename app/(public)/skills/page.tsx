'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Code, Database, Globe, Smartphone, Zap } from "lucide-react"

interface Skill {
  id: string
  name: string
  level: number
  category: string
  order: number
}

const categoryIcons = {
  'Frontend': Globe,
  'Backend': Database,
  'Mobile': Smartphone,
  'DevOps': Zap,
  'Programming': Code,
  'Other': Code
}

const categoryColors = {
  'Frontend': 'bg-blue-500',
  'Backend': 'bg-green-500',
  'Mobile': 'bg-purple-500',
  'DevOps': 'bg-orange-500',
  'Programming': 'bg-red-500',
  'Other': 'bg-gray-500'
}

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch('/api/public/skills')
        if (response.ok) {
          const data = await response.json()
          setSkills(data)
        }
      } catch (error) {
        console.error('Error fetching skills:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchSkills()
  }, [])

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  const getLevelText = (level: number) => {
    if (level >= 90) return 'Expert'
    if (level >= 70) return 'Advanced'
    if (level >= 50) return 'Intermediate'
    return 'Beginner'
  }

  const getLevelColor = (level: number) => {
    if (level >= 90) return 'text-green-600 dark:text-green-400'
    if (level >= 70) return 'text-blue-600 dark:text-blue-400'
    if (level >= 50) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-gray-600 dark:text-gray-400'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight mb-6">
            My <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive overview of my technical skills and expertise across different domains
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="space-y-12">
          {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => {
            const IconComponent = categoryIcons[category as keyof typeof categoryIcons] || Code
            const colorClass = categoryColors[category as keyof typeof categoryColors] || 'bg-gray-500'
            
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center space-x-3 text-2xl">
                      <div className={`p-2 rounded-lg ${colorClass} text-white`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span>{category}</span>
                      <Badge variant="secondary" className="ml-auto">
                        {categorySkills.length} skills
                      </Badge>
                    </CardTitle>
                    <CardDescription>
                      Technical skills and proficiency in {category.toLowerCase()} development
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {categorySkills
                        .sort((a, b) => a.order - b.order)
                        .map((skill, skillIndex) => (
                          <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ 
                              duration: 0.4, 
                              delay: categoryIndex * 0.1 + skillIndex * 0.05 
                            }}
                            className="space-y-3 p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors duration-300"
                          >
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-gray-900 dark:text-white">
                                {skill.name}
                              </h3>
                              <Badge 
                                variant="outline" 
                                className={getLevelColor(skill.level)}
                              >
                                {getLevelText(skill.level)}
                              </Badge>
                            </div>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="text-gray-600 dark:text-gray-400">
                                  Proficiency
                                </span>
                                <span className="font-medium text-gray-900 dark:text-white">
                                  {skill.level}%
                                </span>
                              </div>
                              <Progress 
                                value={skill.level} 
                                className="h-2"
                              />
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {skills.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
              <Code className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No Skills Found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Skills will appear here once they are added to the portfolio.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
