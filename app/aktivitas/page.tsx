import type { ReactNode } from "react";

/* ---------- Tipe data ---------- */
type Peminjaman = {
  id: number;
  judul: string;
  tanggalPinjam: string;
  batasKembali: string;
  status: "Dipinjam" | "Jatuh Tempo";
};

type Perpanjangan = {
  id: number;
  judul: string;
  batasLama: string;
  batasBaru: string;
  status: "Menunggu" | "Disetujui" | "Ditolak";
};

type Pengembalian = {
  id: number;
  judul: string;
  tanggalPinjam: string;
  tanggalKembali: string;
  status: "Tepat Waktu" | "Terlambat";
};

const dataPeminjaman: Peminjaman[] = [
  { id: 1, judul: "Anak Semua Bangsa", tanggalPinjam: "20 Nov 2026", batasKembali: "04 Des 2026", status: "Dipinjam" },
 
];

const dataPerpanjangan: Perpanjangan[] = [
  
];

const dataPengembalian: Pengembalian[] = [
  
];

/* ---------- Komponen kecil ---------- */
const badgeStyle: Record<string, string> = {
  Dipinjam: "bg-blue-50 text-blue-700 ring-blue-600/20",
  "Jatuh Tempo": "bg-red-50 text-red-700 ring-red-600/20",
  Menunggu: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Disetujui: "bg-green-50 text-green-700 ring-green-600/20",
  Ditolak: "bg-red-50 text-red-700 ring-red-600/20",
  "Tepat Waktu": "bg-green-50 text-green-700 ring-green-600/20",
  Terlambat: "bg-red-50 text-red-700 ring-red-600/20",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        badgeStyle[status] ?? "bg-gray-50 text-gray-700 ring-gray-600/20"
      }`}
    >
      {status}
    </span>
  );
}

type Column<T> = {
  header: string;
  render: (row: T, index: number) => ReactNode;
};

function DataTable<T extends { id: number }>({
  caption,
  columns,
  rows,
  emptyText,
}: {
  caption: string;
  columns: Column<T>[];
  rows: T[];
  emptyText: string;
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-[#f3f7fb] text-xs uppercase tracking-wide text-[#14497d]">
          <tr>
            {columns.map((col) => (
              <th key={col.header} scope="col" className="px-4 py-3 font-semibold">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-10 text-center text-gray-500"
              >
                {emptyText}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={row.id} className="transition hover:bg-gray-50">
                {columns.map((col) => (
                  <td key={col.header} className="px-4 py-3 text-gray-700">
                    {col.render(row, i)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function Section({
  title,
  desc,
  children,
}: {
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">{title}</h2>
      <p className="mt-1 text-gray-600">{desc}</p>
      {children}
    </section>
  );
}

/* ---------- Definisi kolom ---------- */
const kolomPeminjaman: Column<Peminjaman>[] = [
  { header: "No", render: (_, i) => i + 1 },
  { header: "Judul Buku", render: (r) => <span className="font-medium text-gray-900">{r.judul}</span> },
  { header: "Tanggal Pinjam", render: (r) => r.tanggalPinjam },
  { header: "Batas Kembali", render: (r) => r.batasKembali },
  { header: "Status", render: (r) => <StatusBadge status={r.status} /> },
];

const kolomPerpanjangan: Column<Perpanjangan>[] = [
  { header: "No", render: (_, i) => i + 1 },
  { header: "Judul Buku", render: (r) => <span className="font-medium text-gray-900">{r.judul}</span> },
  { header: "Batas Lama", render: (r) => r.batasLama },
  { header: "Batas Baru", render: (r) => r.batasBaru },
  { header: "Status", render: (r) => <StatusBadge status={r.status} /> },
];

const kolomPengembalian: Column<Pengembalian>[] = [
  { header: "No", render: (_, i) => i + 1 },
  { header: "Judul Buku", render: (r) => <span className="font-medium text-gray-900">{r.judul}</span> },
  { header: "Tanggal Pinjam", render: (r) => r.tanggalPinjam },
  { header: "Tanggal Kembali", render: (r) => r.tanggalKembali },
  { header: "Status", render: (r) => <StatusBadge status={r.status} /> },
];

/* ---------- Halaman ---------- */
export default function AktivitasPage() {
  // TODO: ambil data asli di sini, mis. const dataPeminjaman = await getPeminjaman();
  return (
    <main className="flex-1 bg-white text-gray-900">
      {/* Judul */}
      <section className="bg-gradient-to-b from-[#f3f7fb] to-white">
        <div className="mx-auto max-w-3xl px-6 pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          <p className="text-sm font-medium tracking-widest text-[#14497d] uppercase">
            Perpustakaan MOA
          </p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Aktivitas</h1>
          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Pantau peminjaman, perpanjangan, dan pengembalian buku digital Anda.
          </p>
        </div>
      </section>

      {/* Tabel */}
      <div className="mx-auto max-w-5xl px-6 pb-16 sm:pb-24">
        <Section title="Peminjaman" desc="Kelola peminjaman buku digital Anda di sini!">
          <DataTable
            caption="Daftar peminjaman buku digital"
            columns={kolomPeminjaman}
            rows={dataPeminjaman}
            emptyText="Belum ada peminjaman."
          />
        </Section>

        <Section title="Perpanjangan" desc="Kelola perpanjangan peminjaman buku digital Anda di sini!">
          <DataTable
            caption="Daftar perpanjangan peminjaman buku digital"
            columns={kolomPerpanjangan}
            rows={dataPerpanjangan}
            emptyText="Belum ada perpanjangan."
          />
        </Section>

        <Section title="Pengembalian" desc="Kelola pengembalian buku digital Anda di sini!">
          <DataTable
            caption="Daftar pengembalian buku digital"
            columns={kolomPengembalian}
            rows={dataPengembalian}
            emptyText="Belum ada pengembalian."
          />
        </Section>
      </div>
    </main>
  );
}
