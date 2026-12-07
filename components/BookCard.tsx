import Image from "next/image";
import Link from "next/link";

interface BookCardProps {
  id: number;
  title: string;
  author: string;
  category: string;
  nomorpanggil: string;
  isAvailable: boolean;
  image?: string;
}

export default function BookCard({
  id,
  title,
  author,
  category,
  nomorpanggil,
  isAvailable,
  image,
}: BookCardProps) {
  return (
    <div className="w-full max-w-[240px] border rounded-xl p-3 shadow-sm hover:shadow-md transition bg-white flex flex-col">
      <div className="relative w-full h-56 mb-4 bg-gray-50 rounded-md overflow-hidden flex items-center justify-center">
        {image ? (
          <Image
            src={image}
            alt={`Cover buku ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, 300px"
            className="object-contain"
          />
        ) : (
          <p className="text-sm text-gray-400">Cover belum tersedia</p>
        )}
      </div>

      <h3 className="text-lg font-bold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 mb-3">Penulis: {author}</p>
      <p className="text-xs text-gray-500 mb-4">Kategori: {category}</p>
      <p className="text-sm text-gray-600 mb-4">
        Nomor DDC: {nomorpanggil}
      </p>

      <div className="flex items-center justify-between mt-auto">
        <span
          className={`text-xs px-2 py-1 rounded ${
            isAvailable
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {isAvailable ? "Tersedia" : "Dipinjam"}
        </span>

        <Link
          href={`/detail-book/${id}`}
          className="text-sm font-semibold text-[#14497d] hover:text-[#14497d]/80"
        >
          Detail
        </Link>
      </div>
    </div>
  );
}