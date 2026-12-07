
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ProfilPage() {
  const router = useRouter();
  const [user, setUser] = useState({
    nama: "Mara Denaya",
    email: "maradenaya@email.com",
    nomorAnggota: "MOA-001",
    jenisKelamin: "Perempuan",
    tanggalBergabung: "14 Agustus 2026",
  });

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">
         <button
          onClick={() => router.push("/")}
          className="mb-8 text-[#14497d] hover:text-[#14497d]/80 font-medium">
          ◀ Kembali
         </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Profil Pengguna
        </h1>

        <section className="bg-white rounded-2xl shadow-sm border p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center gap-5 mb-8">
            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-4xl">
              👤
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold text-gray-900">
                {user.nama}
              </h2>
              <p className="text-gray-500">{user.email}</p>
              <span className="inline-block mt-2 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                Anggota MOA
              </span>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-5">
              Informasi Pengguna
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Nama Lengkap</p>
                <p className="font-medium text-gray-900">{user.nama}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="font-medium text-gray-900">{user.email}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Nomor Anggota</p>
                <p className="font-medium text-gray-900">{user.nomorAnggota}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Jenis Kelamin</p>
                <p className="font-medium text-gray-900">{user.jenisKelamin}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-1">Tanggal Bergabung</p>
                <p className="font-medium text-gray-900">
                  {user.tanggalBergabung}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-6 flex justify-end">
            <button
              onClick={() => alert("Fitur edit profil akan segera tersedia.")}
              className="bg-[#14497d] hover:bg-[#14497d]/80 text-white px-6 py-3 rounded-lg font-semibold transition"
            >
              Edit Profil
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
