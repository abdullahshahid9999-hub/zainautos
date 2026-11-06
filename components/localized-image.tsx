"use client";

import Image, { type ImageProps } from "next/image";
import { useLanguage } from "./language-provider";

export default function LocalizedImage(props: ImageProps) { const { t } = useLanguage(); return <Image {...props} alt={t(props.alt)} />; }
