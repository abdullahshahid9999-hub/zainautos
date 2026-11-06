import type { CSSProperties } from "react";

export function Icon({ name, size = 20, style }: { name: "arrow" | "snow" | "bolt" | "gauge" | "pin" | "phone" | "wrench"; size?: number; style?: CSSProperties }) {
  return <svg width={size} height={size} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name === "arrow" && <><path d="M5 12h14M13 6l6 6-6 6" /></>}
    {name === "wrench" && <path d="M21 7a6 6 0 0 1-8 6L6 20a2.1 2.1 0 0 1-3-3l7-7a6 6 0 0 1 7-8l-4 4 3 3 4-4Z"/>}
    {name === "snow" && <><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10.5l4-1-1-4M20.5 13.5l-4 1 1 4M3.5 13.5l4 1-1 4M20.5 10.5l-4-1 1-4" /></>}
    {name === "bolt" && <path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z" />}
    {name === "gauge" && <><path d="M4 18a9 9 0 1 1 16 0M12 12l4-4M5 14H3M19 14h2M12 5V3" /><circle cx="12" cy="14" r="2" /></>}
    {name === "pin" && <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    {name === "phone" && <path d="m7 3 3 5-3 2a15 15 0 0 0 7 7l2-3 5 3-1 4C10 23 1 14 3 4l4-1Z" />}
  </svg>;
}
