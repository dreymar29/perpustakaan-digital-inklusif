import Link from "next/link";

const categories = ["Semua", "Skripsi", "Jurnal", "Buku Teks", "E-Book", "Audio"];

const collections = [
  {
    title: "Koleksi Digital",
    desc: "Jurnal, artikel dan karya ilmiah yang dapat diakses kapan saja.",
    href: "/koleksi-digital",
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
    title: "Katalog",
    desc: "Telusuri seluruh koleksi berdasarkan judul, penulis atau topik.",
    href: "/katalog",
    icon: (
      <path
        d="M4 6h16M4 12h16M4 18h10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    ),
  },
  {
    title: "Aktivitas",
    desc: "Kegiatan sirkluasimu akan tersimpan disini.",
    href: "/aktivitas",
    icon: (
      <path
        d="M8 3v3M16 3v3M4 9h16M5.5 5h13A1.5 1.5 0 0 1 20 6.5v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A1.5 1.5 0 0 1 5.5 5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  },
];

export default function Home() {
  return (
    <main className="flex-1 bg-white text-gray-900">
      
      <section  className="relative flex min-h-[450px] items-center justify-center overflow-hidden bg-cover bg-center px-6 text-center" style={{
    backgroundImage: `
     linear-gradient(
      rgba(255, 255, 255, 0.6),
      rgba(255, 255, 255, 0.6)
    ),
      url('/images/background-library.jpg')
    `,
  }}>
        <div className="bg-white/75 backdrop-blur-sm rounded-2xl px-6 py-8 sm:px-10 sm:py-10 max-w-3xl mx-auto">
          <p className="text-sm font-medium tracking-widest text-[#14497d] uppercase">
            Perpustakaan MOA
          </p>

          <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
            Selamat datang!
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Temukan berbagai koleksi buku digital, jurnal dan karya ilmiah
            lainnya dalam satu tempat yang tenang dan mudah dijangkau.
          </p>
        </div>

      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">Jelajahi Perpustakaan</h2>
          <p className="mt-2 text-gray-600">Mulai dari mana pun yang kamu suka.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-2xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#14497d]/40 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14497d]/10 text-[#14497d]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  {item.icon}
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.desc}</p>
              <span className="mt-4 inline-flex items-center text-sm font-medium text-[#14497d]">
                Buka
                <span className="ml-1 transition group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pt-6 pb-14 text-center sm:pt-4 sm:pb-15">
        <h2 className="text-2xl font-semibold sm:text-3xl">Siap mulai membaca?</h2>
        <p className="mt-3 text-gray-600">
          Kami sangat mengapresiasi seluruh minat literasi kamu!
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/katalog"
            className="rounded-full bg-[#14497d] border border-gray-300 px-6 py-2.5 text-sm font-medium text-white transition hover:border-[#14497d] hover:text-white"
          >
            Lihat Katalog
          </Link>
        </div>
      </section>
    </main>
  );
}
