import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const homepageSettingsSchema = z.object({
  profileName: z.string(),
  profileInitials: z.string(),
  heroTitle: z.string(),
  heroSubtitle: z.string(),
  heroDescription: z.string(),
  aboutSection: z.string(),
  profileImage: z.string().nullable().optional(),
  resumeUrl: z.string().nullable().optional(),
  showStats: z.boolean(),
  statsProjects: z.number().int().min(0),
  statsExperience: z.number().int().min(0),
  statsClients: z.number().int().min(0),
  statsTech: z.number().int().min(0),
  ctaPrimary: z.string(),
  ctaSecondary: z.string(),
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
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace')
    return NextResponse.json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    console.log('PUT /api/admin/homepage-settings - Starting request')
    
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      console.log('Unauthorized access attempt')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('User authorized, reading body...')
    const body = await request.json()
    console.log('Received body:', JSON.stringify(body, null, 2))
    
    // Extract only the fields we want to validate and update
    const dataToValidate = {
      profileName: body.profileName || "Alex Morgan",
      profileInitials: body.profileInitials || "AM",
      heroTitle: body.heroTitle || "Full Stack Developer",
      heroSubtitle: body.heroSubtitle || "Building amazing web experiences",
      heroDescription: body.heroDescription || "I'm a passionate developer with expertise in modern web technologies.",
      aboutSection: body.aboutSection || "I'm a passionate full-stack developer with over 3 years of experience creating digital solutions that make a difference.",
      profileImage: body.profileImage,
      resumeUrl: body.resumeUrl,
      showStats: body.showStats !== undefined ? body.showStats : true,
      statsProjects: body.statsProjects || 50,
      statsExperience: body.statsExperience || 3,
      statsClients: body.statsClients || 25,
      statsTech: body.statsTech || 15,
      ctaPrimary: body.ctaPrimary || "View My Work",
      ctaSecondary: body.ctaSecondary || "Contact Me",
      socialGithub: body.socialGithub,
      socialLinkedin: body.socialLinkedin,
      socialTwitter: body.socialTwitter,
      socialEmail: body.socialEmail
    }
    
    console.log('Data to validate:', JSON.stringify(dataToValidate, null, 2))
    
    const validationResult = homepageSettingsSchema.safeParse(dataToValidate)
    if (!validationResult.success) {
      console.error('Validation failed:', validationResult.error.errors)
      return NextResponse.json({ 
        error: 'Validation error', 
        details: validationResult.error.errors 
      }, { status: 400 })
    }
    
    const validatedData = validationResult.data
    console.log('Validated data:', JSON.stringify(validatedData, null, 2))

    // Convert empty strings to null for optional URL fields
    const processedData = {
      ...validatedData,
      profileImage: validatedData.profileImage || null,
      resumeUrl: validatedData.resumeUrl || null,
      socialGithub: validatedData.socialGithub || null,
      socialLinkedin: validatedData.socialLinkedin || null,
      socialTwitter: validatedData.socialTwitter || null,
      socialEmail: validatedData.socialEmail || null
    }

    let settings = await prisma.homepageSettings.findFirst()
    
    if (settings) {
      settings = await prisma.homepageSettings.update({
        where: { id: settings.id },
        data: processedData
      })
    } else {
      settings = await prisma.homepageSettings.create({
        data: processedData
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('Validation error:', error.errors)
      return NextResponse.json({ error: 'Validation error', details: error.errors }, { status: 400 })
    }
    console.error('Error updating homepage settings:', error)
    console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace')
    console.error('Error message:', error instanceof Error ? error.message : 'Unknown error')
    return NextResponse.json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
