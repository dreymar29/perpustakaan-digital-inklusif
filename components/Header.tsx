
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-[#14497d] border-b border-gray-200 p-4 flex flex-wrap justify-between items-center">

      <Link href="/" className="flex items-center gap-3">
        <Image
          src="/images/LOGO MOA.png"
          alt="Logo Perpustakaan MOA"
          width={45}
          height={45}
          className="object-contain"
        />
        <span className="text-lg font-bold text-white">
          Perpustakaan MOA
        </span>
      </Link>

      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="md:hidden text-white text-2xl px-2"
        aria-label="Buka menu navigasi"
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>

      <nav
        className={`${
          isMenuOpen ? "flex" : "hidden"
        } w-full flex-col items-start gap-4 mt-4 md:mt-0 md:w-auto md:flex md:flex-row md:items-center md:gap-5`}
      >
        <Link
          href="/"
          onClick={() => setIsMenuOpen(false)}
          className="text-gray-200 hover:text-white"
        >
          Home
        </Link>

        <Link
          href="/about"
          onClick={() => setIsMenuOpen(false)}
          className="text-gray-200 hover:text-white"
        >
          About
        </Link>

        <Link
          href="/katalog"
          onClick={() => setIsMenuOpen(false)}
          className="text-gray-200 hover:text-white"
        >
          Katalog
        </Link>

        <Link
          href="/koleksi-digital"
          onClick={() => setIsMenuOpen(false)}
          className="text-gray-200 hover:text-white"
        >
          Koleksi Digital
        </Link>

        <Link
          href="/aktivitas"
          onClick={() => setIsMenuOpen(false)}
          className="text-gray-200 hover:text-white"
        >
          Aktivitas
        </Link>

        <Link
          href="/profil"
          onClick={() => setIsMenuOpen(false)}
          className="bg-white text-[#14497d] px-4 py-2 rounded-lg hover:bg-white/80 transition"
        >
          👤
        </Link>
      </nav>

    </header>
  );
}