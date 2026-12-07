"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const identifier = form.get("identifier");
    const password = form.get("password");

    // TODO: sambungkan ke sistem autentikasi (API / NextAuth / dll.)
    console.log({ identifier, password });

    setLoading(false);
  }

  return (
    <main className="flex flex-1 items-center justify-center bg-gradient-to-b from-[#f3f7fb] to-white px-4 py-14 sm:py-20">
      <div className="w-full max-w-md">
     
        <div className="mb-8 text-center">
          <p className="text-sm font-medium tracking-widest text-[#14497d] uppercase">
            Selamat Datang
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-gray-900 sm:text-4xl">
            Masuk
          </h1>
          <p className="mt-3 text-gray-600">
            Silakan login untuk mengakses koleksi digital kami!
          </p>
        </div>

        {/* Kartu form */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="identifier"
                className="mb-1.5 block text-sm font-medium text-gray-700"
              >
                Email atau NIM
              </label>
              <input
                id="identifier"
                name="identifier"
                type="text"
                required
                autoComplete="username"
                placeholder="nama@moa.ac.id"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#14497d] focus:ring-2 focus:ring-[#14497d]/20"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Kata sandi
                </label>
                <Link
                  href="/lupa-password"
                  className="text-sm text-[#14497d] hover:underline"
                >
                  Lupa kata sandi?
                </Link>
              </div>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-20 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#14497d] focus:ring-2 focus:ring-[#14497d]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
                  }
                  className="absolute inset-y-0 right-3 my-auto h-fit rounded px-2 py-1 text-xs font-medium text-gray-500 transition hover:text-[#14497d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14497d]"
                >
                  {showPassword ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                name="remember"
                className="h-4 w-4 rounded border-gray-300 accent-[#14497d]"
              />
              Ingat saya
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#14497d] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0f3a65] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14497d] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>
        </div>

        {/* Tautan bawah */}
        <p className="mt-6 text-center text-sm text-gray-600">
          Belum punya akun?{" "}
          <Link
            href="/register"
            className="font-medium text-[#14497d] hover:underline"
          >
            Daftar sekarang
          </Link>
        </p>
        <p className="mt-2 text-center text-sm">
          <Link href="/" className="text-gray-500 hover:text-[#14497d]">
            ← Kembali ke beranda
          </Link>
        </p>
      </div>
    </main>
  );
}
