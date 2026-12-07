"use client";

export default function AboutPage() {
  return (
     <main className="flex-1 bg-white text-gray-900">
      
      <section className="bg-gradient-to-b from-[#f3f7fb] to-white">
        <div className="mx-auto max-w-3xl px-6 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          <p className="text-sm font-medium tracking-widest text-[#14497d] uppercase">
            Perpustakaan MOA
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Tentang Kami
          </h1>
          <p className="text-gray-900 text-justify mt-4">
            Perpustakaan MOA merupakan digital library yang dirancang untuk eksplorasi kepada pengguna yang merupakan siswa/i MOA.
            Dibentuk sejak 2026 untuk menyediakan akses informasi dan koleksi digital yang mudah dijangkau oleh seluruh pengguna.
            Anda wajib login untuk meminjam buku yang anda butuhkan agar data tetap terintegrasi dan tercatat aktivitas membaca.
          </p>
          <h5 className="mt-6 text-lg font-semibold text-gray-900 text-justify">
            Kontak
          </h5>
          <p className="text-gray-900 text-justify mt-2">
            Telp: +123 456 789 <br />
            Email: digilib@moa.ac.id
          </p>
        </div>
      </section>

      </main>
  );
}
