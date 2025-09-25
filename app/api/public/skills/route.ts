import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { cacheGet, cacheSet } from "@/lib/redis"

export async function GET() {
  try {
    const cacheKey = 'public:skills:v1'
    const cached = await cacheGet(cacheKey)
    if (cached) return NextResponse.json(cached)

    const skills = await prisma.skill.findMany({
      orderBy: { order: 'asc' }
    })

    await cacheSet(cacheKey, skills, 300)

    return NextResponse.json(skills)
  } catch (error) {
    console.error("Error fetching skills:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
