import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { messageSchema } from "@/lib/validations/message"
import nodemailer from "nodemailer"
import { getRedis } from "@/lib/redis"

// Simple rate limit: prefer Redis, fallback to in-memory
const memoryStore = new Map<string, { count: number; resetTime: number }>()
async function checkRateLimit(ip: string): Promise<boolean> {
  const windowSec = 15 * 60
  const maxRequests = 5
  const redis = await getRedis()
  if (redis) {
    const key = `ratelimit:contact:${ip}`
    const current = await (redis as any).incr(key)
    if (current === 1) {
      await (redis as any).expire(key, windowSec)
    }
    return current <= maxRequests
  }

  const now = Date.now()
  const record = memoryStore.get(ip)
  if (!record || now > record.resetTime) {
    memoryStore.set(ip, { count: 1, resetTime: now + windowSec * 1000 })
    return true
  }
  if (record.count >= maxRequests) return false
  record.count++
  return true
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    if (!(await checkRateLimit(ip))) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const body = await request.json()
    
    // Honeypot check
    if (body.website) {
      return NextResponse.json({ success: true }) // Silent success for bots
    }
    
    const validatedData = messageSchema.parse(body)

    // Save message to database
    const message = await prisma.message.create({
      data: validatedData
    })

    // Send email notification (if configured)
    try {
      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || '587'),
          secure: false,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        })

        await transporter.sendMail({
          from: process.env.SMTP_FROM,
          to: process.env.ADMIN_EMAIL,
          subject: `New Portfolio Contact: ${validatedData.name}`,
          html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${validatedData.name}</p>
            <p><strong>Email:</strong> ${validatedData.email}</p>
            <p><strong>Message:</strong></p>
            <p>${validatedData.body.replace(/\n/g, '<br>')}</p>
            <p><em>Submitted at: ${new Date().toLocaleString()}</em></p>
          `,
        })
      }
    } catch (emailError) {
      console.warn("Email notification failed:", emailError)
      // Don't fail the request if email fails
    }

    return NextResponse.json({ success: true, id: message.id }, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: "Validation error", details: error }, { status: 400 })
    }
    
    console.error("Error creating message:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
