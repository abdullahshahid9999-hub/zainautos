import { isLocale, type Locale } from "./translations";

export const locales = ["ar", "ur", "en"] as const;
export const pagePaths = ["/", "/services", "/enquiry", "/emergency", "/locations", "/story", "/gallery", "/reviews"] as const;
export function localeFromPath(path: string): Locale {
  const segment = path.split("/")[1];
  return isLocale(segment) ? segment : "ar";
}
export function stripLocale(path: string): string {
  const match = path.match(/^\/(ar|ur|en)(?=\/|$|[?#])/);
  return match ? path.slice(match[0].length) || "/" : path;
}
export function localizedPath(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  const clean = stripLocale(path);
  return `/${locale}${clean === "/" ? "" : clean}`;
}
