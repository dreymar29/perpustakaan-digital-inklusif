
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#14497d] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <h3 className="font-semibold text-lg mb-3">
              Perpustakaan MOA
            </h3>
            <p className="text-sm text-blue-100 leading-relaxed">
              Magic Street, 34, USA <br />

              Telp: +123 456 789 <br />
              Email: digilib@moa.ac.id
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">
              Akses Cepat
            </h3>
            <ul className="space-y-2 text-sm text-blue-100">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Malaka Olivia Academy School
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Pendaftaraan Siswa/i Baru
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Cabang MOA School
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-3">
              Sosial Media
            </h3>
            <p className="text-sm text-blue-100 leading-relaxed">
              Instagram: @moadigilib <br />
              Facebook: MOA Digital Library <br />
              LinkedIn: MOA Digital Library
            </p>
          </div>

        </div>

        <div className="border-t border-blue-300/30 mt-10 pt-6 text-center">
          <p className="text-sm text-blue-100">
            © 2026 Perpustakaan MOA.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
