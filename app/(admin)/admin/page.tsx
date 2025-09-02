"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, GraduationCap, Award, MessageSquare, Zap, Users, Eye, MousePointer, Clock, Globe, Smartphone } from "lucide-react"
import { StatsCard } from "@/components/admin/stats-card"
import { AnalyticsChart } from "@/components/admin/analytics-chart"
import { 
  generateVisitorStats, 
  generateTrafficData, 
  generatePageViewData, 
  generateDeviceData, 
  generateLocationData,
  formatDuration,
  formatNumber 
} from "@/lib/analytics"

interface DashboardStats {
  skills: number
  projects: number
  education: number
  certificates: number
  messages: number
  unreadMessages: number
}

interface RecentMessage {
  id: string
  name: string
  email: string
  body: string
  read: boolean
  createdAt: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentMessages, setRecentMessages] = useState<RecentMessage[]>([])
  const [loading, setLoading] = useState(true)
  
  // Analytics data
  const [visitorStats] = useState(() => generateVisitorStats())
  const [trafficData] = useState(() => generateTrafficData())
  const [pageViewData] = useState(() => generatePageViewData())
  const [deviceData] = useState(() => generateDeviceData())
  const [locationData] = useState(() => generateLocationData())

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [skillsRes, projectsRes, educationRes, certificatesRes, messagesRes] = await Promise.all([
          fetch('/api/admin/skills'),
          fetch('/api/admin/projects'),
          fetch('/api/admin/education'),
          fetch('/api/admin/certificates'),
          fetch('/api/admin/messages?limit=5'),
        ])

        const [skills, projects, education, certificates, messagesData] = await Promise.all([
          skillsRes.json(),
          projectsRes.json(),
          educationRes.json(),
          certificatesRes.json(),
          messagesRes.json(),
        ])

        setStats({
          skills: skills.length,
          projects: projects.length,
          education: education.length,
          certificates: certificates.length,
          messages: messagesData.pagination?.total || 0,
          unreadMessages: messagesData.messages?.filter((m: any) => !m.read).length || 0,
        })

        setRecentMessages(messagesData.messages || [])
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4 }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Analytics Dashboard
        </h2>
        <p className="text-muted-foreground mt-2">
          Comprehensive overview of your portfolio performance and visitor analytics
        </p>
      </motion.div>

      {/* Visitor Analytics Stats */}
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <StatsCard
          title="Total Visitors"
          value={formatNumber(visitorStats.totalVisitors)}
          icon={Users}
          color="blue"
          change={{ value: 12, type: 'increase' }}
          description="All time visitors"
        />
        <StatsCard
          title="Page Views"
          value={formatNumber(visitorStats.pageViews)}
          icon={Eye}
          color="green"
          change={{ value: 8, type: 'increase' }}
          description="Total page views"
        />
        <StatsCard
          title="Bounce Rate"
          value={`${visitorStats.bounceRate}%`}
          icon={MousePointer}
          color="orange"
          change={{ value: 3, type: 'decrease' }}
          description="Visitors who left quickly"
        />
        <StatsCard
          title="Avg. Session"
          value={formatDuration(visitorStats.avgSessionDuration)}
          icon={Clock}
          color="purple"
          change={{ value: 15, type: 'increase' }}
          description="Time spent on site"
        />
      </motion.div>

      {/* Content Stats */}
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-5"
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <StatsCard
          title="Skills"
          value={stats?.skills || 0}
          icon={Zap}
          color="blue"
          description="Technical skills"
        />
        <StatsCard
          title="Projects"
          value={stats?.projects || 0}
          icon={Briefcase}
          color="green"
          description="Portfolio projects"
        />
        <StatsCard
          title="Education"
          value={stats?.education || 0}
          icon={GraduationCap}
          color="purple"
          description="Educational background"
        />
        <StatsCard
          title="Certificates"
          value={stats?.certificates || 0}
          icon={Award}
          color="orange"
          description="Professional certificates"
        />
        <StatsCard
          title="Messages"
          value={stats?.messages || 0}
          icon={MessageSquare}
          color="red"
          description={stats?.unreadMessages ? `${stats.unreadMessages} unread` : "Contact messages"}
        />
      </motion.div>

      {/* Charts Section */}
      <motion.div
        className="grid gap-6 lg:grid-cols-2"
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <motion.div variants={fadeInUp}>
          <AnalyticsChart
            title="Traffic Overview"
            description="Daily visitors and page views over the last 30 days"
            data={trafficData.map(item => ({
              date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              visitors: item.visitors,
              pageViews: item.pageViews
            }))}
            type="line"
            dataKey="visitors"
            xAxisKey="date"
            color="#3b82f6"
          />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <AnalyticsChart
            title="Device Usage"
            description="Visitor breakdown by device type"
            data={deviceData}
            type="pie"
            dataKey="value"
            xAxisKey="name"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="grid gap-6 lg:grid-cols-2"
        initial="initial"
        animate="animate"
        variants={stagger}
      >
        <motion.div variants={fadeInUp}>
          <AnalyticsChart
            title="Popular Pages"
            description="Most visited pages on your portfolio"
            data={pageViewData}
            type="bar"
            dataKey="views"
            xAxisKey="page"
            color="#8b5cf6"
          />
        </motion.div>

        <motion.div variants={fadeInUp}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="w-5 h-5" />
                <span>Top Locations</span>
              </CardTitle>
              <CardDescription>
                Countries with the most visitors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {locationData.map((location, index) => (
                  <div key={location.country} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </div>
                      <span className="font-medium">{location.country}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {formatNumber(location.visitors)} visitors
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Recent Messages */}
      <motion.div variants={fadeInUp}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5" />
              <span>Recent Messages</span>
            </CardTitle>
            <CardDescription>
              Latest contact form submissions from visitors
            </CardDescription>
          </CardHeader>
          <CardContent>
            {recentMessages.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No messages yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Messages from your contact form will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentMessages.map((message) => (
                  <motion.div
                    key={message.id}
                    className={`p-4 border rounded-xl transition-colors ${
                      !message.read 
                        ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800' 
                        : 'bg-card hover:bg-muted/50'
                    }`}
                    whileHover={{ scale: 1.01 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {message.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium">{message.name}</p>
                          <p className="text-sm text-muted-foreground">{message.email}</p>
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{message.body}</p>
                    {!message.read && (
                      <div className="mt-3 flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-xs text-blue-600 font-medium">Unread</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
