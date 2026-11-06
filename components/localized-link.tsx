"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "./language-provider";
import { localizedPath } from "../lib/routing";

export default function LocalizedLink(props: ComponentProps<typeof Link>) {
  const { locale } = useLanguage();
  return <Link {...props} href={typeof props.href === "string" ? localizedPath(props.href, locale) : props.href} />;
}
