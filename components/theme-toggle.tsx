"use client";
import { useLanguage } from "./language-provider";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const {t}=useLanguage();
  const [dark,setDark]=useState(false);
  useEffect(()=>{setDark(document.documentElement.classList.contains("dark"));},[]);
  function toggle(){const next=!dark;setDark(next);document.documentElement.classList.toggle("dark",next);try{localStorage.setItem("zain-theme-blue",next?"dark":"light");}catch{}}
  return <button type="button" className="theme-control focus-ring" onClick={toggle} aria-label={t(dark?"Use light mode":"Use dark mode")}><span aria-hidden="true">{dark?"☾":"☀"}</span></button>;
}
