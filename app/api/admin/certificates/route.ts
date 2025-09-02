import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { certificateSchema } from "@/lib/validations/certificate"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const certificates = await prisma.certificate.findMany({
      orderBy: { order: 'asc' }
    })

    return NextResponse.json(certificates)
  } catch (error) {
    console.error("Error fetching certificates:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'ADMIN') {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = certificateSchema.parse(body)

    const certificate = await prisma.certificate.create({
      data: {
        ...validatedData,
        issueDate: new Date(validatedData.issueDate),
        expireDate: validatedData.expireDate ? new Date(validatedData.expireDate) : null,
      }
    })

    return NextResponse.json(certificate, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: "Validation error", details: error }, { status: 400 })
    }
    
    console.error("Error creating certificate:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
