import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    let settings = await prisma.homepageSettings.findFirst()
    
    if (!settings) {
      // Create default settings if none exist
      settings = await prisma.homepageSettings.create({
        data: {}
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching homepage settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
