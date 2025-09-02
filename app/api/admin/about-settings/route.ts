import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const aboutSettingsSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  image: z.string().nullable().optional(),
  skills: z.string(),
  experience: z.string(),
  education: z.string(),
  interests: z.string(),
  downloadCV: z.string().nullable().optional()
})

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let settings = await prisma.aboutSettings.findFirst()
    
    if (!settings) {
      settings = await prisma.aboutSettings.create({
        data: {}
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error fetching about settings:', error)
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
    
    const dataToValidate = {
      title: body.title || "About Me",
      subtitle: body.subtitle || "Get to know me better",
      description: body.description || "I'm a passionate developer with a love for creating amazing digital experiences.",
      image: body.image,
      skills: body.skills || "JavaScript, TypeScript, React, Next.js, Node.js",
      experience: body.experience || "3+ years of experience in web development",
      education: body.education || "Computer Science Graduate",
      interests: body.interests || "Web Development, UI/UX Design, Open Source",
      downloadCV: body.downloadCV
    }
    
    const validationResult = aboutSettingsSchema.safeParse(dataToValidate)
    if (!validationResult.success) {
      return NextResponse.json({ 
        error: 'Validation error', 
        details: validationResult.error.errors 
      }, { status: 400 })
    }
    
    const validatedData = validationResult.data

    const processedData = {
      ...validatedData,
      image: validatedData.image || null,
      downloadCV: validatedData.downloadCV || null
    }

    let settings = await prisma.aboutSettings.findFirst()
    
    if (settings) {
      settings = await prisma.aboutSettings.update({
        where: { id: settings.id },
        data: processedData
      })
    } else {
      settings = await prisma.aboutSettings.create({
        data: processedData
      })
    }

    return NextResponse.json(settings)
  } catch (error) {
    console.error('Error updating about settings:', error)
    return NextResponse.json({ 
      error: 'Internal server error',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
