"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scroll
          ? "bg-black/70 backdrop-blur-xl border-b border-green-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-green-500 flex items-center justify-center text-black text-xl font-bold shadow-lg shadow-green-500/40">
            O
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              One <span className="text-green-400">Hosting</span>
            </h1>

            <p className="text-xs text-zinc-500">
              Premium Cloud Solutions
            </p>
          </div>
        </div>

        {/* Menú */}
        <nav className="hidden lg:flex items-center gap-8 text-white font-medium">
          <a href="#" className="hover:text-green-400 transition">Inicio</a>
          <a href="#" className="hover:text-green-400 transition">VPS</a>
          <a href="#" className="hover:text-green-400 transition">Hosting</a>
          <a href="#" className="hover:text-green-400 transition">Game Hosting</a>
          <a href="#" className="hover:text-green-400 transition">Dominios</a>
          <a href="#" className="hover:text-green-400 transition">Contacto</a>
        </nav>

        {/* Botones */}
        <div className="flex items-center gap-4">

          <a
            href="https://discord.gg/vmDUtr3jh"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-xl bg-[#5865F2] text-white font-bold hover:bg-[#4752C4] transition"
          >
            Discord
          </a>

          <button className="px-5 py-2 rounded-xl border border-zinc-700 text-white hover:border-green-400 hover:text-green-400 transition">
            Login
          </button>

          <a
            href="/checkout"
            className="px-6 py-2 rounded-xl bg-green-500 text-black font-bold hover:bg-green-400 transition shadow-lg shadow-green-500/30"
          >
            Comprar
          </a>

        </div>

      </div>
    </header>
  );
}