// middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { getSession, SessionType } from "@/lib/session";

// Public routes that don't require authentication
const publicRoutes = ['/login', '/register', '/api/auth', '/_next', '/favicon.ico'];

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip middleware for public routes
    if (publicRoutes.some(route => pathname.startsWith(route))) {
        return NextResponse.next();
    }

    // Check session for protected routes
    const session: SessionType | null = await getSession();

    if (!session) {
        // Redirect to login with return url
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('callbackUrl', pathname);
        return NextResponse.redirect(loginUrl, {status: 302});
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api/auth (authentication routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        '/((?!api/auth|_next/static|_next/image|favicon.ico).*)',
    ],
}