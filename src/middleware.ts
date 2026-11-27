// middleware.ts
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET
  });
  const url = req.nextUrl;

  const isAuthPage =
    url.pathname.startsWith("/sign-in") ||
    url.pathname.startsWith("/sign-up") ||
    url.pathname.startsWith("/verify-email");

  const isProtectedPage =
    url.pathname.startsWith("/online-order") ||
    url.pathname.startsWith("/cart") ||
    url.pathname.startsWith("/orders");


  if (!token && isProtectedPage) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }


  // if (token && isAuthPage) {
  //   return NextResponse.redirect(new URL("/online-order", req.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/sign-in",
    "/sign-up",
    "/verify-email/:path*",
    "/online-order/:path*",
    "/cart/:path*",
    "/orders/:path*",
  ],
};