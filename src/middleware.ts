import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected routes by role
const protectedRoutes = {
  admin: ['/admin'],
  owner: ['/owners'],
  tenant: ['/appointments'],
  all: ['/appointments', '/owners', '/admin'],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Log all requests in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`[${new Date().toISOString()}] ${request.method} ${pathname}`);
  }

  // Check if route needs authentication
  const isProtected = protectedRoutes.all.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected) {
    // In a real app, check auth token from cookies
    // For now, we'll rely on client-side checks
    const response = NextResponse.next();
    response.headers.set('x-middleware-cache', 'no-cache');
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
