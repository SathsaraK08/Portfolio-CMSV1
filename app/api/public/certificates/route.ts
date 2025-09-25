import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { cacheGet, cacheSet } from "@/lib/redis"

export async function GET() {
  try {
    const cacheKey = 'public:certificates:v1'
    const cached = await cacheGet(cacheKey)
    if (cached) return NextResponse.json(cached)

    const certificates = await prisma.certificate.findMany({
      orderBy: { order: 'asc' }
    })

    await cacheSet(cacheKey, certificates, 300)

    return NextResponse.json(certificates)
  } catch (error) {
    console.error("Error fetching certificates:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
