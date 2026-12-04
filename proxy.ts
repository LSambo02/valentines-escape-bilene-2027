import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const isPortuguesePage = request.nextUrl.pathname === "/pt" || request.nextUrl.pathname.startsWith("/pt/");

  requestHeaders.set("x-leolindo-document-language", isPortuguesePage ? "pt-MZ" : "en");

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/", "/pt", "/pt/:path*"],
};
