"use client";
import { useEffect } from "react";

export default function Nav() {
  useEffect(() => {
    const nav = document.querySelector("nav") as HTMLElement;
    const handler = () => {
      nav.style.background = window.scrollY > 60 ? "rgba(7,10,8,0.95)" : "rgba(7,10,8,0.72)";
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav>
      <div className="nav-logo"><span>Super</span>Hub</div>
      <div className="nav-links">
        <a href="#space">Ruang</a>
        <a href="#facilities">Fasilitas</a>
        <a href="#token">Token HUB</a>
        <a href="#roadmap">Peta Jalan</a>
        <a href="#waitlist">Investasi</a>
      </div>
      <a href="#waitlist" className="nav-cta">Daftar Sekarang</a>
    </nav>
  );
}
