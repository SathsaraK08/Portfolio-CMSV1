import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com'
const adminPassword = process.env.ADMIN_PASSWORD || 'Passw0rd!'

async function main() {
  const hash = await bcrypt.hash(adminPassword, 12)
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { password: hash, role: 'ADMIN' },
    create: { email: adminEmail, password: hash, name: 'Admin', role: 'ADMIN' }
  })

  // Create default footer settings
  await prisma.footerSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      companyName: 'Alex Morgan',
      description: 'Full Stack Developer passionate about creating amazing web experiences.',
      copyright: ' 2024 Alex Morgan. All rights reserved.',
      showSocialLinks: true,
      showQuickLinks: true,
      socialEmail: 'contact@alexmorgan.dev'
    }
  })

  // Create default about settings
  await prisma.aboutSettings.upsert({
    where: { id: 'default' },
    update: {},
    create: {
      id: 'default',
      title: 'About Me',
      subtitle: 'Get to know me better',
      description: 'I\'m a passionate full-stack developer with over 3 years of experience creating digital solutions that make a difference. I love turning complex problems into simple, beautiful designs.',
      skills: 'JavaScript, TypeScript, React, Next.js, Node.js, Python, PostgreSQL, MongoDB, AWS, Docker',
      experience: '3+ years of experience in web development',
      education: 'Computer Science Graduate',
      interests: 'Web Development, UI/UX Design, Open Source, Machine Learning'
    }
  })

  // Optional: seed skills safely if Skill.name is unique
  const skills = [
    { name: 'TypeScript', level: 90, category: 'Programming Languages', order: 1 },
    { name: 'Next.js', level: 90, category: 'Frameworks', order: 2 }
  ]
  for (const s of skills) {
    try {
      await prisma.skill.upsert({ where: { name: s.name }, update: s, create: s })
    } catch (e) {
      console.log(`Skill ${s.name} already exists or error:`, e)
    }
  }

  console.log(`Seeded admin: ${adminEmail}`)
}

main().catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
