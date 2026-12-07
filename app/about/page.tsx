"use client";

import Breadcrumbs from "@/components/Breadcrumbs";

export default function AboutPage() {
  return (
     <main className="flex-1 bg-white text-gray-900">
     <Breadcrumbs />

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 pt-14 pb-10 text-center sm:pt-10 sm:pb-14">
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Tentang Kami
          </h1>
          <p className="text-gray-900 text-justify mt-4">
            Perpustakaan MOA merupakan digital library yang dirancang untuk eksplorasi, layanan perpustakaan digital serta sumber referensi 
            kepada pengguna yang merupakan siswa/i MOA. Website merupakan integrasi layanan digital dari perpustakaan MOA dibawah Yayasan Belia Nusa.
            Disini, anda dapat mengakses E-Book, E-Journal, E-Resources, E-Repository dan riwayat aktivitas sirkulasi secara digital dan fleksibel.
            Siswa/i MOA wajib login untuk meminjam buku yang anda butuhkan agar data tetap terintegrasi dan tercatat aktivitas membaca.
          </p>

          <h5 className="mt-6 text-lg font-semibold text-gray-900 text-justify">
            Struktur Organisasi
          </h5>
          <p className="text-gray-900 text-justify mt-2">
            👤 Kepala Perpustakaan: Dr. Surya Cendana <br />
            👤 Kepala Pengelolaan dan Pengadaan: Yanto Cesaya <br />
            👤 Staf Layanan: Bayu Camela <br />
            👤 Staf IT: Teguh Kangayu <br />
            👤 Staf Administrasi: Kamal Hasanudin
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
