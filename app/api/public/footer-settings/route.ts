import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    let settings = await prisma.footerSettings.findFirst()
    
    if (!settings) {
      // Create default settings if none exist
      settings = await prisma.footerSettings.create({
        data: {}
      })
    }

    return NextResponse.json(settings, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    })
  } catch (error) {
    console.error('Error fetching footer settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
