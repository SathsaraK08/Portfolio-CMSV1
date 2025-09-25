import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { cacheGet, cacheSet } from "@/lib/redis"

export async function GET() {
  try {
    const cacheKey = 'public:education:v1'
    const cached = await cacheGet(cacheKey)
    if (cached) return NextResponse.json(cached)

    const education = await prisma.education.findMany({
      orderBy: { order: 'asc' }
    })

    await cacheSet(cacheKey, education, 300)

    return NextResponse.json(education)
  } catch (error) {
    console.error("Error fetching education:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
