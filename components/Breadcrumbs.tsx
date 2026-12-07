
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const pageNames: Record<string, string> = {
  about: "Tentang Kami",
  katalog: "Katalog",
  "koleksi-digital": "Koleksi Digital",
  aktivitas: "Aktivitas",
  "detail-buku": "Detail Buku",
};

export default function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  const isBookDetail = segments[0] === "detail-buku";

  const breadcrumbs = isBookDetail
    ? [
        { name: "Katalog", href: "/katalog" },
        { name: "Detail Buku", href: pathname },
      ]
    : segments.map((segment, index) => ({
        name: pageNames[segment] || segment,
        href: "/" + segments.slice(0, index + 1).join("/"),
      }));

  return (
    <nav aria-label="Breadcrumb" className="px-6 pt-5 sm:px-20 sm:pt-6 items-center justify-center">
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        <li>
          <Link
            href="/"
            className="text-gray-500 hover:text-[#14497d] transition"
          >
            Beranda
          </Link>
        </li>

        {breadcrumbs.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            <span className="text-gray-400">/</span>

            {index === breadcrumbs.length - 1 ? (
              <span className="font-semibold text-[#14497d]">
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-gray-500 hover:text-[#14497d] transition"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
