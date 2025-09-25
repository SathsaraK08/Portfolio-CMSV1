# Portfolio CMS

A production-ready personal portfolio with a full-featured Content Management System built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## Features

- **Admin CMS**: Complete CRUD operations for Skills, Projects, Education, Certificates, and Messages
- **Authentication**: NextAuth.js with role-based access control
- **Database**: PostgreSQL with Prisma ORM
- **File Uploads**: Cloudinary integration with signed uploads
- **Email**: Contact form with Nodemailer SMTP
- **UI**: Modern interface with Tailwind CSS and shadcn/ui
- **Security**: Route protection, validation, and rate limiting
- **Caching**: Optional Redis caching for public APIs and rate limiting

## Tech Stack

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- React Hook Form + Zod validation
- Framer Motion (ready for animations)

### Backend
- Prisma ORM
- PostgreSQL database
- NextAuth.js authentication
- Cloudinary media storage
- Nodemailer email service

## Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- PostgreSQL database
- Cloudinary account (optional)
- SMTP email service (optional)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your values:

   | Variable | Description | Required |
   |----------|-------------|----------|
   | `DATABASE_URL` | PostgreSQL connection string | ✅ |
   | `NEXTAUTH_SECRET` | NextAuth secret key | ✅ |
   | `NEXTAUTH_URL` | Application URL | ✅ |
   | `ADMIN_EMAIL` | Admin user email | ✅ |
   | `ADMIN_PASSWORD` | Admin user password | ✅ |
   | `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name | ⚠️ |
   | `CLOUDINARY_API_KEY` | Cloudinary API key | ⚠️ |
   | `CLOUDINARY_API_SECRET` | Cloudinary API secret | ⚠️ |
   | `CLOUDINARY_UPLOAD_FOLDER` | Upload folder name | ⚠️ |
   | `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud (client) | ⚠️ |
   | `SMTP_HOST` | SMTP server host | ⚠️ |
   | `SMTP_PORT` | SMTP server port | ⚠️ |
   | `SMTP_USER` | SMTP username | ⚠️ |
   | `SMTP_PASS` | SMTP password | ⚠️ |
   | `SMTP_FROM` | From email address | ⚠️ |
   | `REDIS_URL` | Redis URL for caching | ⚠️ |

   ✅ = Required, ⚠️ = Optional (features will be disabled if missing)

3. **Set up the database**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Portfolio: http://localhost:3000
   - Admin CMS: http://localhost:3000/admin
   - Login: http://localhost:3000/login

## API Routes

### Admin APIs (Protected)
- `POST /api/admin/skills` - Create skill
- `GET /api/admin/skills` - List skills
- `GET /api/admin/skills/:id` - Get skill
- `PATCH /api/admin/skills/:id` - Update skill
- `DELETE /api/admin/skills/:id` - Delete skill
- `POST /api/admin/projects` - Create project
  (alias: `experience`)
- `GET /api/admin/projects` - List projects
- `GET /api/admin/projects/:id` - Get project
- `PATCH /api/admin/projects/:id` - Update project
- `DELETE /api/admin/projects/:id` - Delete project
-
- `POST /api/admin/experience` - Create experience (alias of projects)
- `GET /api/admin/experience` - List experience
- `GET /api/admin/experience/:id` - Get experience
- `PATCH /api/admin/experience/:id` - Update experience
- `DELETE /api/admin/experience/:id` - Delete experience
- `POST /api/admin/education` - Create education
- `GET /api/admin/education` - List education
- `GET /api/admin/education/:id` - Get education
- `PATCH /api/admin/education/:id` - Update education
- `DELETE /api/admin/education/:id` - Delete education
- `POST /api/admin/certificates` - Create certificate
- `GET /api/admin/certificates` - List certificates
- `GET /api/admin/certificates/:id` - Get certificate
- `PATCH /api/admin/certificates/:id` - Update certificate
- `DELETE /api/admin/certificates/:id` - Delete certificate
- `GET /api/admin/messages` - List messages
- `PATCH /api/admin/messages/:id` - Update message
- `DELETE /api/admin/messages/:id` - Delete message
- `POST /api/admin/uploads/sign` - Sign Cloudinary upload

### Public APIs
- `GET /api/public/skills` - List skills
- `GET /api/public/projects` - List projects
 - `GET /api/public/experience` - List experience (alias of projects)
- `GET /api/public/education` - List education
- `GET /api/public/certificates` - List certificates
 - `GET /api/public/about` - About content
- `POST /api/public/contact` - Send contact message

### API Examples
- See `docs/api.http` for ready-to-run examples (VS Code REST Client compatible)

## Development Commands

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:migrate   # Run Prisma migrations
npm run db:generate  # Generate Prisma client
npm run db:seed      # Seed database
npm run db:reset     # Reset database
```

## Project Structure

```
├── app/
│   ├── (admin)/admin/          # Admin CMS pages
│   ├── (public)/               # Public portfolio pages
│   ├── api/                    # API routes
│   ├── login/                  # Authentication
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── admin/                  # Admin-specific components
│   └── public/                 # Public-facing components
├── lib/
│   ├── validations/            # Zod schemas
│   ├── auth.ts                 # NextAuth configuration
│   ├── prisma.ts               # Prisma client
│   ├── cloudinary.ts           # Cloudinary config
│   ├── redis.ts                # Optional Redis helper
│   └── utils.ts                # Utility functions
├── prisma/
│   ├── schema.prisma           # Database schema
│   └── seed.ts                 # Database seeding
└── types/                      # TypeScript type definitions
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Prisma](https://prisma.io/) - Database toolkit
- [Supabase](https://supabase.com/) - Backend as a service

---

Built with ❤️ using modern web technologies

## Env Checklist

Run `npm run check:env` to see required/optional variables detected at build/runtime.
