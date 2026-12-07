import { NextResponse } from "next/server";

export function middleware(request) {
  const hostHeader =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const hostname = hostHeader.split(":")[0].toLowerCase();

  if (hostname === "rapidmoney.in") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "www.rapidmoney.in";
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
