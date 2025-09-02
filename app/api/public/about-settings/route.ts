import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    let settings = await prisma.aboutSettings.findFirst()
    
    if (!settings) {
      settings = await prisma.aboutSettings.create({
        data: {}
      })
    }

    return NextResponse.json(settings, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600'
      }
    })
  } catch (error) {
    console.error('Error fetching about settings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch about settings' }, 
      { status: 500 }
    )
  }
}
