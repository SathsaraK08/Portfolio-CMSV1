import { withAuth } from "next-auth/middleware"

export default withAuth(
  function middleware(req) {
    // Add any additional middleware logic here
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const { pathname } = req.nextUrl

        // Protect admin routes
        if (pathname.startsWith('/admin')) {
          return token?.role === 'ADMIN'
        }

        // Protect admin API routes
        if (pathname.startsWith('/api/admin')) {
          return token?.role === 'ADMIN'
        }

        // Allow public routes
        return true
      },
    },
  }
)

export const config = {
  matcher: ['/admin/:path*', '/api/admin/:path*']
}
