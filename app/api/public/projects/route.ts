import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { cacheGet, cacheSet } from "@/lib/redis"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const featured = searchParams.get('featured')
    const published = searchParams.get('published')
    const limit = searchParams.get('limit')

    const where: any = {}
    
    if (featured === 'true') {
      where.featured = true
    }
    
    if (published !== 'false') {
      where.published = true
    }

    const cacheKey = `public:projects:v1:${JSON.stringify({where,limit})}`
    const cached = await cacheGet(cacheKey)
    if (cached) return NextResponse.json(cached)

    const projects = await prisma.project.findMany({
      where,
      orderBy: { order: 'asc' },
      take: limit ? parseInt(limit) : undefined,
    })

    await cacheSet(cacheKey, projects, 300)

    return NextResponse.json(projects)
  } catch (error) {
    console.error("Error fetching projects:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
