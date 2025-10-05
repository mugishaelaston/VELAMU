import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { getUserRoleFromToken, hasAccessToPath } from "./lib/auth"

// Define the paths that require authentication
const PROTECTED_PATHS = [
  "/patient-portal",
  "/doctors-portal",
  "/clinics-portal",
  "/clinic-portal",
  "/pharmacy-portal",
  "/admin-portal",
  "/dashboard",
  "/connections",
]

// Define public paths that don't require authentication
const PUBLIC_PATHS = [
  "/",
  "/login",
  "/register",
  "/register-doctor",
  "/register-clinic",
  "/about",
  "/contact",
  "/features",
  "/pricing",
  "/devices",
  "/blog",
  "/terms",
  "/privacy",
  "/compliance",
  "/support",
  "/documentation",
  "/how-it-works",
  "/learn-more",
  "/health-tips",
  "/technology",
  "/unauthorized",
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Check if the path is public (doesn't require authentication)
  const isPublicPath = PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))

  // Check if the path is protected
  const isProtectedPath = PROTECTED_PATHS.some((path) => pathname.startsWith(path))

  // If it's not a public path and not explicitly protected, treat it as protected
  const requiresAuth = !isPublicPath || isProtectedPath

  if (requiresAuth) {
    // Check if user is authenticated
    const authToken = request.cookies.get("auth_token")?.value

    if (!authToken) {
      // Redirect to login page if not authenticated
      const url = new URL("/login", request.url)
      url.searchParams.set("redirect", pathname)
      return NextResponse.redirect(url)
    }

    // Get user role from token
    const userRole = getUserRoleFromToken(authToken)

    // Check if user has access to this specific protected path
    if (isProtectedPath) {
      const hasAccess = hasAccessToPath(userRole, pathname)

      if (!hasAccess) {
        // Redirect to unauthorized page
        return NextResponse.redirect(new URL("/unauthorized", request.url))
      }
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|images|placeholder.svg).*)",
  ],
}
