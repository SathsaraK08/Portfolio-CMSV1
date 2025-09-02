import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const footerSettingsSchema = z.object({
  companyName: z.string(),
  description: z.string(),
  copyright: z.string(),
  showSocialLinks: z.boolean(),
  showQuickLinks: z.boolean(),
  socialGithub: z.string().nullable().optional(),
  socialLinkedin: z.string().nullable().optional(),
  socialTwitter: z.string().nullable().optional(),
  socialEmail: z.string().nullable().optional()
})

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let settings = await prisma.footerSettings.findFirst()
    
    if (!settings) {
      // Create default settings if none exist
      settings = await prisma.footerSettings.create({
        data: {}
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching footer settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = footerSettingsSchema.parse(body)

    // Convert empty strings to null for optional URL fields
    const processedData = {
      ...validatedData,
      socialGithub: validatedData.socialGithub || null,
      socialLinkedin: validatedData.socialLinkedin || null,
      socialTwitter: validatedData.socialTwitter || null,
      socialEmail: validatedData.socialEmail || null
    }

    let settings = await prisma.footerSettings.findFirst()
    
    if (settings) {
      settings = await prisma.footerSettings.update({
        where: { id: settings.id },
        data: processedData
      })
    } else {
      settings = await prisma.footerSettings.create({
        data: processedData
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Validation error', details: error.errors }, { status: 400 })
    }
    console.error('Error updating footer settings:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
