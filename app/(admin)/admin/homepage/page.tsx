"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { ModernImageUpload } from '@/components/ui/modern-image-upload'
import { useToast } from '@/hooks/use-toast'
import { Eye, Save, Settings } from "lucide-react";

interface HomepageSettings {
  id?: string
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
  socialGithub?: string
  socialLinkedin?: string
  socialTwitter?: string
  socialEmail?: string
}

const defaultSettings: HomepageSettings = {
  profileName: "Alex Morgan",
  profileInitials: "AM",
  heroTitle: "Full Stack Developer",
  heroSubtitle: "Building amazing web experiences",
  heroDescription: "I'm a passionate developer with expertise in modern web technologies. I love creating beautiful, functional, and user-friendly applications.",
  aboutSection: "I'm a passionate full-stack developer with over 3 years of experience creating digital solutions that make a difference.",
  profileImage: "",
  resumeUrl: "",
  showStats: true,
  statsProjects: 50,
  statsExperience: 3,
  statsClients: 25,
  statsTech: 15,
  ctaPrimary: "View My Work",
  ctaSecondary: "Contact Me",
  socialGithub: "",
  socialLinkedin: "",
  socialTwitter: "",
  socialEmail: ""
}

export default function HomepageSettingsPage() {
  const [settings, setSettings] = useState<HomepageSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/homepage-settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      }
    } catch (error) {
      console.error('Error fetching settings:', error)
      toast({
        title: "Error",
        description: "Failed to load homepage settings",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!settings) return
    
    setSaving(true)
    try {
      const response = await fetch('/api/admin/homepage-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Homepage settings updated successfully"
        })
      } else {
        throw new Error('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      toast({
        title: "Error",
        description: "Failed to save homepage settings",
        variant: "destructive"
      })
    } finally {
      setSaving(false)
    }
  }

  const updateSetting = (key: keyof HomepageSettings, value: any) => {
    if (!settings) return
    setSettings({ ...settings, [key]: value })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!settings) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">Failed to load homepage settings</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Homepage Settings
          </h2>
          <p className="text-muted-foreground mt-2">
            Customize your homepage content, hero section, and social links
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="outline" asChild>
            <a href="/" target="_blank" rel="noopener noreferrer">
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </a>
          </Button>
          <Button onClick={handleSave} disabled={saving}>
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Hero Section Settings */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Hero Section</span>
              </CardTitle>
              <CardDescription>
                Main headline and description on your homepage
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="profileName">Profile Name</Label>
                <Input
                  id="profileName"
                  value={settings.profileName}
                  onChange={(e) => updateSetting('profileName', e.target.value)}
                  placeholder="Alex Morgan"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="profileInitials">Profile Initials</Label>
                <Input
                  id="profileInitials"
                  value={settings.profileInitials}
                  onChange={(e) => updateSetting('profileInitials', e.target.value)}
                  placeholder="AM"
                  maxLength={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroTitle">Hero Title</Label>
                <Input
                  id="heroTitle"
                  value={settings.heroTitle}
                  onChange={(e) => updateSetting('heroTitle', e.target.value)}
                  placeholder="Full Stack Developer"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                <Input
                  id="heroSubtitle"
                  value={settings.heroSubtitle}
                  onChange={(e) => updateSetting('heroSubtitle', e.target.value)}
                  placeholder="Full Stack Developer & UI/UX Enthusiast"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroDescription">Hero Description</Label>
                <Textarea
                  id="heroDescription"
                  value={settings.heroDescription}
                  onChange={(e) => updateSetting('heroDescription', e.target.value)}
                  placeholder="Crafting digital experiences with modern technologies..."
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="aboutSection">About Section</Label>
                <Textarea
                  id="aboutSection"
                  value={settings.aboutSection}
                  onChange={(e) => updateSetting('aboutSection', e.target.value)}
                  placeholder="Tell visitors more about yourself and your experience..."
                  rows={3}
                />
              </div>

              <ModernImageUpload
                label="Profile Image"
                value={settings.profileImage}
                onChange={(url) => updateSetting('profileImage', url)}
                placeholder="Enter image URL or upload file"
                aspectRatio="square"
                maxSize={5}
              />

              <div className="space-y-2">
                <Label htmlFor="resumeUrl">Resume URL</Label>
                <Input
                  id="resumeUrl"
                  value={settings.resumeUrl || ''}
                  onChange={(e) => updateSetting('resumeUrl', e.target.value)}
                  placeholder="https://example.com/resume.pdf"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats & CTA Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Stats Section */}
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
              <CardDescription>
                Homepage statistics display
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <Label htmlFor="showStats">Show Statistics</Label>
                <Switch
                  id="showStats"
                  checked={settings.showStats}
                  onCheckedChange={(checked) => updateSetting('showStats', checked)}
                />
              </div>

              {settings.showStats && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="statsProjects">Projects</Label>
                    <Input
                      id="statsProjects"
                      type="number"
                      value={settings.statsProjects}
                      onChange={(e) => updateSetting('statsProjects', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="statsExperience">Years Experience</Label>
                    <Input
                      id="statsExperience"
                      type="number"
                      value={settings.statsExperience}
                      onChange={(e) => updateSetting('statsExperience', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="statsClients">Happy Clients</Label>
                    <Input
                      id="statsClients"
                      type="number"
                      value={settings.statsClients}
                      onChange={(e) => updateSetting('statsClients', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="statsTech">Technologies</Label>
                    <Input
                      id="statsTech"
                      type="number"
                      value={settings.statsTech}
                      onChange={(e) => updateSetting('statsTech', parseInt(e.target.value) || 0)}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* CTA Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Call-to-Action Buttons</CardTitle>
              <CardDescription>
                Button text for homepage actions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ctaPrimary">Primary Button Text</Label>
                <Input
                  id="ctaPrimary"
                  value={settings.ctaPrimary}
                  onChange={(e) => updateSetting('ctaPrimary', e.target.value)}
                  placeholder="View Projects"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ctaSecondary">Secondary Button Text</Label>
                <Input
                  id="ctaSecondary"
                  value={settings.ctaSecondary}
                  onChange={(e) => updateSetting('ctaSecondary', e.target.value)}
                  placeholder="Download Resume"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
            <CardDescription>
              Your social media profiles and contact information
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="socialGithub">GitHub URL</Label>
                <Input
                  id="socialGithub"
                  value={settings.socialGithub || ''}
                  onChange={(e) => updateSetting('socialGithub', e.target.value)}
                  placeholder="https://github.com/yourusername"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialLinkedin">LinkedIn URL</Label>
                <Input
                  id="socialLinkedin"
                  value={settings.socialLinkedin || ''}
                  onChange={(e) => updateSetting('socialLinkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/yourusername"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialTwitter">Twitter URL</Label>
                <Input
                  id="socialTwitter"
                  value={settings.socialTwitter || ''}
                  onChange={(e) => updateSetting('socialTwitter', e.target.value)}
                  placeholder="https://twitter.com/yourusername"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="socialEmail">Email Address</Label>
                <Input
                  id="socialEmail"
                  type="email"
                  value={settings.socialEmail || ''}
                  onChange={(e) => updateSetting('socialEmail', e.target.value)}
                  placeholder="contact@yourdomain.com"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
