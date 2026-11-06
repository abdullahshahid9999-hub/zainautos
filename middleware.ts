import { NextResponse,type NextRequest } from "next/server";
import { localeFromPath } from "./lib/routing";

// The root layout sits above [locale], so pass the URL language explicitly.
// Overwrite the header on every page request; never trust an incoming value.
export function middleware(request:NextRequest){
  const requestHeaders=new Headers(request.headers);
  requestHeaders.set("x-zain-locale",localeFromPath(request.nextUrl.pathname));
  return NextResponse.next({request:{headers:requestHeaders}});
}
export const config={matcher:["/((?!_next/|images/|fonts/|social-image|icon.png|robots.txt|sitemap.xml).*)"]};
