'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Save, Eye, Settings } from "lucide-react"

interface FooterSettings {
  id?: string
  companyName: string
  description: string
  copyright: string
  showSocialLinks: boolean
  showQuickLinks: boolean
  socialGithub?: string
  socialLinkedin?: string
  socialTwitter?: string
  socialEmail?: string
}

const defaultSettings: FooterSettings = {
  companyName: "Alex Morgan",
  description: "Full Stack Developer passionate about creating amazing web experiences.",
  copyright: "© 2024 Alex Morgan. All rights reserved.",
  showSocialLinks: true,
  showQuickLinks: true,
  socialGithub: "",
  socialLinkedin: "",
  socialTwitter: "",
  socialEmail: ""
}

export default function FooterSettingsPage() {
  const [settings, setSettings] = useState<FooterSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/admin/footer-settings')
      if (response.ok) {
        const data = await response.json()
        setSettings(data)
      } else {
        setSettings(defaultSettings)
      }
    } catch (error) {
      console.error('Error fetching footer settings:', error)
      setSettings(defaultSettings)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    if (!settings) return
    
    setSaving(true)
    try {
      const response = await fetch('/api/admin/footer-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Footer settings updated successfully"
        })
      } else {
        throw new Error('Failed to save settings')
      }
    } catch (error) {
      console.error('Error saving settings:', error)
      toast({
        title: "Error",
        description: "Failed to save footer settings",
        variant: "destructive"
      })
    } finally {
      setSaving(false)
    }
  }

  const updateSetting = (key: keyof FooterSettings, value: any) => {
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
        <p className="text-muted-foreground">Failed to load footer settings</p>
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
            Footer Settings
          </h2>
          <p className="text-muted-foreground mt-2">
            Customize your website footer content and social links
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
        {/* Basic Information */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5" />
                <span>Basic Information</span>
              </CardTitle>
              <CardDescription>
                Company name, description, and copyright information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={settings.companyName}
                  onChange={(e) => updateSetting('companyName', e.target.value)}
                  placeholder="Alex Morgan"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={settings.description}
                  onChange={(e) => updateSetting('description', e.target.value)}
                  placeholder="Brief description about yourself or company..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="copyright">Copyright Text</Label>
                <Input
                  id="copyright"
                  value={settings.copyright}
                  onChange={(e) => updateSetting('copyright', e.target.value)}
                  placeholder="© 2024 Alex Morgan. All rights reserved."
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Display Options & Social Links */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          {/* Display Options */}
          <Card>
            <CardHeader>
              <CardTitle>Display Options</CardTitle>
              <CardDescription>
                Control what elements appear in your footer
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="showSocialLinks">Show Social Links</Label>
                  <p className="text-sm text-muted-foreground">
                    Display social media icons in footer
                  </p>
                </div>
                <Switch
                  id="showSocialLinks"
                  checked={settings.showSocialLinks}
                  onCheckedChange={(checked) => updateSetting('showSocialLinks', checked)}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="showQuickLinks">Show Quick Links</Label>
                  <p className="text-sm text-muted-foreground">
                    Display navigation links in footer
                  </p>
                </div>
                <Switch
                  id="showQuickLinks"
                  checked={settings.showQuickLinks}
                  onCheckedChange={(checked) => updateSetting('showQuickLinks', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Social Links */}
          <Card>
            <CardHeader>
              <CardTitle>Social Links</CardTitle>
              <CardDescription>
                Add your social media profiles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="socialGithub">GitHub URL</Label>
                <Input
                  id="socialGithub"
                  value={settings.socialGithub || ''}
                  onChange={(e) => updateSetting('socialGithub', e.target.value)}
                  placeholder="https://github.com/username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="socialLinkedin">LinkedIn URL</Label>
                <Input
                  id="socialLinkedin"
                  value={settings.socialLinkedin || ''}
                  onChange={(e) => updateSetting('socialLinkedin', e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="socialTwitter">Twitter URL</Label>
                <Input
                  id="socialTwitter"
                  value={settings.socialTwitter || ''}
                  onChange={(e) => updateSetting('socialTwitter', e.target.value)}
                  placeholder="https://twitter.com/username"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="socialEmail">Email Address</Label>
                <Input
                  id="socialEmail"
                  value={settings.socialEmail || ''}
                  onChange={(e) => updateSetting('socialEmail', e.target.value)}
                  placeholder="your.email@example.com"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
