// Mock analytics data - in a real app, this would come from your analytics service
export interface VisitorStats {
  totalVisitors: number
  uniqueVisitors: number
  pageViews: number
  bounceRate: number
  avgSessionDuration: number
}

export interface PageViewData {
  page: string
  views: number
  uniqueViews: number
}

export interface TrafficData {
  date: string
  visitors: number
  pageViews: number
}

export interface DeviceData {
  name: string
  value: number
}

export interface LocationData {
  country: string
  visitors: number
}

// Mock data generators
export function generateVisitorStats(): VisitorStats {
  return {
    totalVisitors: Math.floor(Math.random() * 10000) + 5000,
    uniqueVisitors: Math.floor(Math.random() * 8000) + 4000,
    pageViews: Math.floor(Math.random() * 25000) + 15000,
    bounceRate: Math.floor(Math.random() * 30) + 35, // 35-65%
    avgSessionDuration: Math.floor(Math.random() * 180) + 120 // 2-5 minutes
  }
}

export function generateTrafficData(): TrafficData[] {
  const data: TrafficData[] = []
  const today = new Date()
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    data.push({
      date: date.toISOString().split('T')[0],
      visitors: Math.floor(Math.random() * 200) + 50,
      pageViews: Math.floor(Math.random() * 500) + 150
    })
  }
  
  return data
}

export function generatePageViewData(): PageViewData[] {
  return [
    { page: 'Home', views: Math.floor(Math.random() * 5000) + 3000, uniqueViews: Math.floor(Math.random() * 3000) + 2000 },
    { page: 'About', views: Math.floor(Math.random() * 2000) + 1000, uniqueViews: Math.floor(Math.random() * 1500) + 800 },
    { page: 'Projects', views: Math.floor(Math.random() * 3000) + 1500, uniqueViews: Math.floor(Math.random() * 2000) + 1200 },
    { page: 'Contact', views: Math.floor(Math.random() * 1500) + 800, uniqueViews: Math.floor(Math.random() * 1000) + 600 },
    { page: 'Education', views: Math.floor(Math.random() * 1000) + 500, uniqueViews: Math.floor(Math.random() * 800) + 400 },
    { page: 'Certificates', views: Math.floor(Math.random() * 800) + 400, uniqueViews: Math.floor(Math.random() * 600) + 300 }
  ]
}

export function generateDeviceData(): DeviceData[] {
  return [
    { name: 'Desktop', value: Math.floor(Math.random() * 40) + 45 },
    { name: 'Mobile', value: Math.floor(Math.random() * 35) + 35 },
    { name: 'Tablet', value: Math.floor(Math.random() * 15) + 10 }
  ]
}

export function generateLocationData(): LocationData[] {
  const countries = ['United States', 'United Kingdom', 'Canada', 'Germany', 'France', 'Australia', 'India', 'Japan']
  
  return countries.map(country => ({
    country,
    visitors: Math.floor(Math.random() * 1000) + 100
  })).sort((a, b) => b.visitors - a.visitors).slice(0, 6)
}

export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  return `${minutes}m ${remainingSeconds}s`
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}
