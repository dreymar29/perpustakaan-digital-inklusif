import Link from "next/link";

const collections = [
  {
    title: "E-Journal",
    desc: "Kumpulan jurnal ilmiah elektronik dari berbagai bidang ilmu, dapat dibaca dan diunduh kapan saja.",
    href: "#",
    icon: (
      <path
        d="M7 3h8l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 0v4h4M9 12h7M9 16h7M9 8h3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: "E-Resources",
    desc: "Sumber informasi digital seperti e-book, basis data, dan materi pembelajaran untuk menunjang studi.",
    href: "#",
    icon: (
      <path
        d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 1 4 17.5v-12ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 0 1.5-1.5v-12Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
  {
    title: "E-Repository",
    desc: "Arsip karya ilmiah sivitas akademika, termasuk skripsi, tesis, laporan penelitian, dan publikasi.",
    href: "#",
    icon: (
      <path
        d="M4 7c0-1.1 3.6-2 8-2s8 .9 8 2-3.6 2-8 2-8-.9-8-2Zm0 0v5c0 1.1 3.6 2 8 2s8-.9 8-2V7M4 12v5c0 1.1 3.6 2 8 2s8-.9 8-2v-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
];

export default function KoleksiDigitalPage() {
  return (
    <main className="flex-1 bg-white text-gray-900">
      {/* Judul */}
      <section className="bg-gradient-to-b from-[#f3f7fb] to-white">
        <div className="mx-auto max-w-3xl px-6 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          <p className="text-sm font-medium tracking-widest text-[#14497d] uppercase">
            Perpustakaan MOA
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Koleksi Digital
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Akses koleksi digital yang kami sediakan!
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 sm:pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#14497d]/40 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14497d] focus-visible:ring-offset-2"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#14497d]/10 text-[#14497d] transition group-hover:bg-[#14497d] group-hover:text-white">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  {item.icon}
                </svg>
              </span>

              <h2 className="mt-5 text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                {item.desc}
              </p>

              <span className="mt-5 inline-flex items-center text-sm font-medium text-[#14497d]">
                Buka koleksi
                <span
                  className="ml-1 transition group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
