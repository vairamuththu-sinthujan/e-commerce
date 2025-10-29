import { NextRequest } from "next/server";
import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware";

export default function middleware(req: NextRequest) {
    return withAuth(req);
}

// Configure which routes to run middleware on
export const config = {
    matcher: [
        '/dashboard',
        '/dashboard/:path*',
        '/profile/:path*',
        '/vendor/create/:path*',
        '/admin/:path*',
    ]
}