import { type NextRequest, NextResponse } from "next/server"

import { site } from "@/lib/site"

const isDevelopment = process.env.NODE_ENV === "development"
const mediaOrigin = new URL(
  process.env.VIDEO_PUBLIC_BASE_URL || "https://storage.googleapis.com"
).origin

function contentSecurityPolicy(nonce: string) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDevelopment ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${mediaOrigin}`,
    "font-src 'self'",
    `media-src 'self' ${mediaOrigin}`,
    `connect-src 'self'${site.analyticsPath ? " https://reportd.natwelch.com" : ""}${isDevelopment ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ")
}

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64")
  const csp = contentSecurityPolicy(nonce)
  // Next.js reads the nonce from the request CSP header and adds it to its own scripts.
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set("x-nonce", nonce)
  requestHeaders.set("Content-Security-Policy", csp)
  const response = NextResponse.next({ request: { headers: requestHeaders } })
  response.headers.set("Content-Security-Policy", csp)
  return response
}

export const config = {
  matcher: [
    {
      // Skip API routes so large uploads bypass the proxy body size limit.
      source:
        "/((?!api/|_next/static/|_next/image$|_next/image/|favicon\\.ico$|icon\\.svg$|healthz$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
}
