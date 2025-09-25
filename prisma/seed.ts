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
    { name: 'Next.js', level: 90, category: 'Frameworks', order: 2 },
    { name: 'Prisma', level: 85, category: 'ORM', order: 3 },
  ]
  for (const s of skills) {
    try {
      await prisma.skill.upsert({ where: { name: s.name }, update: s, create: s })
    } catch (e) {
      console.log(`Skill ${s.name} already exists or error:`, e)
    }
  }

  // Seed projects (experience)
  const projects = [
    {
      title: 'Portfolio CMS',
      slug: 'portfolio-cms',
      description: 'A personal portfolio with a full-featured CMS built on Next.js.',
      techStack: 'Next.js, TypeScript, Prisma, PostgreSQL, Tailwind',
      githubUrl: 'https://github.com/example/portfolio-cms',
      liveUrl: 'https://example.com',
      featured: true,
      order: 1,
      published: true,
    },
    {
      title: 'E-commerce Platform',
      slug: 'ecommerce-platform',
      description: 'Full-stack e-commerce app with cart, checkout, and admin dashboard.',
      techStack: 'Next.js, PostgreSQL, Stripe',
      githubUrl: 'https://github.com/example/ecommerce',
      liveUrl: null,
      featured: false,
      order: 2,
      published: true,
    },
  ]
  for (const p of projects) {
    try {
      await prisma.project.upsert({ where: { slug: p.slug }, update: p as any, create: p as any })
    } catch (e) {
      console.log(`Project ${p.slug} already exists or error:`, e)
    }
  }

  // Seed education
  try {
    await prisma.education.createMany({
      data: [
        {
          institution: 'Tech University',
          degree: 'B.Sc. Computer Science',
          startDate: new Date('2018-09-01'),
          endDate: new Date('2022-06-30'),
          description: 'Focus on software engineering and web technologies',
          order: 1,
        },
      ],
      skipDuplicates: true,
    })
  } catch (e) {
    console.log('Education already exists or error:', e)
  }

  // Seed certificates
  const certificates = [
    {
      title: 'AWS Certified Cloud Practitioner',
      slug: 'aws-cloud-practitioner',
      issuer: 'Amazon Web Services',
      issueDate: new Date('2023-01-15'),
      url: 'https://aws.amazon.com/certification/',
      tags: 'AWS,Cloud',
      order: 1,
    },
    {
      title: 'Google Analytics Certification',
      slug: 'ga-certification',
      issuer: 'Google',
      issueDate: new Date('2022-08-20'),
      url: 'https://analytics.google.com/',
      tags: 'Analytics,Marketing',
      order: 2,
    },
  ]
  for (const c of certificates) {
    try {
      await prisma.certificate.upsert({ where: { slug: c.slug }, update: c as any, create: c as any })
    } catch (e) {
      console.log(`Certificate ${c.slug} already exists or error:`, e)
    }
  }

  // Seed a sample message
  try {
    await prisma.message.create({
      data: { name: 'Sample User', email: 'user@example.com', body: 'Hello, this is a sample message.' },
    })
  } catch (e) {
    console.log('Sample message not created:', e)
  }

  console.log(`Seeded admin: ${adminEmail}`)
}

main().catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
