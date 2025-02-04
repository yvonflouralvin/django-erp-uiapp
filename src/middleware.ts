import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import authentificationMiddleware from './lib/middleware/authentification/middleware' 
import { AppManifest } from './lib/shared/types/config';


// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) { 
    
    // Authorizations
    const authorization = await authentificationMiddleware(request);
    if(authorization === undefined && request.nextUrl.pathname !== "/login") return NextResponse.redirect(new URL("/login", request.url))
    else if(authorization !== undefined && request.nextUrl.pathname === "/login") return NextResponse.redirect(new URL("/dashboard", request.url))
        
    const res = NextResponse.next()
    return res
}
 
export const config = {
    matcher: [
        '/apps/:path*',
        '/dashboard/:path*',
    ],
  }