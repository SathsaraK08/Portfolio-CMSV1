"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ModernImageUpload } from '@/components/ui/modern-image-upload'
import { useToast } from '@/hooks/use-toast'
import { User, FileText, Award, Heart } from 'lucide-react'

interface AboutSettings {
  id?: string
  title: string
  subtitle: string
  description: string
  image?: string
  skills: string
  experience: string
  education: string
  interests: string
  downloadCV?: string
}

export default function AboutSettingsPage() {
  const [settings, setSettings] = useState<AboutSettings>({
    title: "About Me",
    subtitle: "Get to know me better",
    description: "I'm a passionate developer with a love for creating amazing digital experiences.",
    image: "",
    skills: "JavaScript, TypeScript, React, Next.js, Node.js",
    experience: "3+ years of experience in web development",
    education: "Computer Science Graduate",
    interests: "Web Development, UI/UX Design, Open Source",
    downloadCV: ""
  })
  
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/about-settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error('Failed to fetch about settings:', error)
      toast({
        title: "Error",
        description: "Failed to load about settings",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const updateSetting = (key: keyof AboutSettings, value: string | null) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/admin/about-settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "About settings saved successfully",
        })
      } else {
        throw new Error('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      toast({
        title: "Error",
        description: "Failed to save about settings",
        variant: "destructive"
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">About Settings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Customize your about page content and information
          </p>
        </div>
        <Button 
          onClick={handleSave} 
          disabled={isSaving}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Basic Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Basic Information</span>
              </CardTitle>
              <CardDescription>
                Main content for your about page
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Page Title</Label>
                <Input
                  id="title"
                  value={settings.title}
                  onChange={(e) => updateSetting('title', e.target.value)}
                  placeholder="About Me"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  value={settings.subtitle}
                  onChange={(e) => updateSetting('subtitle', e.target.value)}
                  placeholder="Get to know me better"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={settings.description}
                  onChange={(e) => updateSetting('description', e.target.value)}
                  placeholder="Tell visitors about yourself..."
                  rows={4}
                />
              </div>

              <ModernImageUpload
                label="About Image"
                value={settings.image}
                onChange={(url) => updateSetting('image', url)}
                placeholder="Enter image URL or upload file"
                aspectRatio="landscape"
                maxSize={5}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Professional Information */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Skills & Experience */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>Professional Details</span>
              </CardTitle>
              <CardDescription>
                Your skills and professional background
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="skills">Skills</Label>
                <Textarea
                  id="skills"
                  value={settings.skills}
                  onChange={(e) => updateSetting('skills', e.target.value)}
                  placeholder="JavaScript, TypeScript, React..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Experience</Label>
                <Input
                  id="experience"
                  value={settings.experience}
                  onChange={(e) => updateSetting('experience', e.target.value)}
                  placeholder="3+ years of experience..."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="education">Education</Label>
                <Input
                  id="education"
                  value={settings.education}
                  onChange={(e) => updateSetting('education', e.target.value)}
                  placeholder="Computer Science Graduate"
                />
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="w-5 h-5" />
                <span>Personal Information</span>
              </CardTitle>
              <CardDescription>
                Your interests and downloadable content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="interests">Interests</Label>
                <Textarea
                  id="interests"
                  value={settings.interests}
                  onChange={(e) => updateSetting('interests', e.target.value)}
                  placeholder="Web Development, UI/UX Design..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="downloadCV">CV/Resume URL</Label>
                <Input
                  id="downloadCV"
                  value={settings.downloadCV || ''}
                  onChange={(e) => updateSetting('downloadCV', e.target.value)}
                  placeholder="https://example.com/resume.pdf"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
