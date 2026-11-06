import type { MetadataRoute } from "next";
import { locales,localizedPath,pagePaths } from "../lib/routing";
import { absoluteUrl,languageAlternates,isIndexable } from "../lib/seo";
export default function sitemap():MetadataRoute.Sitemap{
  if(!isIndexable)return [];
  return pagePaths.flatMap(path=>locales.map(locale=>({url:absoluteUrl(localizedPath(path,locale)),alternates:{languages:languageAlternates(path)}})));
}
