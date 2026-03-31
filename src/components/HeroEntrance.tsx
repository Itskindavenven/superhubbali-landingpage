"use client";
import { useEffect } from "react";

export default function HeroEntrance() {
  useEffect(() => {
    const el = document.querySelector(".hero-content") as HTMLElement;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    const t = setTimeout(() => {
      el.style.transition = "opacity 1s ease, transform 1s ease";
      el.style.opacity = "1";
      el.style.transform = "none";
    }, 100);
    return () => clearTimeout(t);
  }, []);

  return null;
}
