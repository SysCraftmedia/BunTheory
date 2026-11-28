
import { auth } from "@/src/app/api/auth/[...nextauth]/option";
import { NextResponse } from "next/server";

export const proxy = auth((req) => {
  const url = req.nextUrl;

  const isProtectedPage =
    url.pathname.startsWith("/online-order") ||
    url.pathname.startsWith("/cart") ||
    url.pathname.startsWith("/orders");

  if (!req.auth && isProtectedPage) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
});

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

