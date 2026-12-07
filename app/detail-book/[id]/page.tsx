"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import booksData from "@/data/books.json";
import Breadcrumbs from "@/components/Breadcrumbs";

type Book = (typeof booksData)[number];

type BorrowRecord = {
  bookId: number;
  title: string;
  author: string;
  borrowedAt: string;
};

export default function DetailBuku() {
  const params = useParams();
  const router = useRouter();

  const [book, setBook] = useState<Book | null>(null);
  const [alreadyBorrowed, setAlreadyBorrowed] = useState(false);

  useEffect(() => {
    const selectedBook = booksData.find(
      (item) => item.id === Number(params.id)
    );

    if (selectedBook) {
      setBook(selectedBook);

      const savedRecords = localStorage.getItem("moaBorrowedBooks");
      const records: BorrowRecord[] = savedRecords
        ? JSON.parse(savedRecords)
        : [];

      setAlreadyBorrowed(
        records.some((record) => record.bookId === selectedBook.id)
      );
    }
  }, [params.id]);

  const handleBorrow = () => {
    if (!book || !book.isAvailable || alreadyBorrowed) return;

    const savedRecords = localStorage.getItem("moaBorrowedBooks");
    const records: BorrowRecord[] = savedRecords
      ? JSON.parse(savedRecords)
      : [];

    const newRecord: BorrowRecord = {
      bookId: book.id,
      title: book.title,
      author: book.author,
      borrowedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "moaBorrowedBooks",
      JSON.stringify([...records, newRecord])
    );

    setAlreadyBorrowed(true);
    alert("Buku berhasil dipinjam!");
  };

  if (!book) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Buku tidak ditemukan.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-5 py-10">
    
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => router.push("/katalog")}
          className="mb-8 text-[#14497d] hover:text-[#14497d]/80 font-medium"
        >
          ◀ Kembali
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="relative w-full h-[420px] bg-gray-50 rounded-xl overflow-hidden">
            {book.image && (
              <Image
                src={book.image}
                alt={`Cover buku ${book.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-5"
              />
            )}
          </div>

          <div>
            <p className="text-sm text-[#14497d] font-semibold mb-3">
              {book.category}
            </p>

            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {book.title}
            </h1>

            <div className="space-y-3 text-gray-600">
              <p>
                <span className="font-semibold text-gray-800">Penulis:</span>{" "}
                {book.author}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Nomor DDC:</span>{" "}
                {book.nomorpanggil}
              </p>
              <p>
                <span className="font-semibold text-gray-800">Status:</span>{" "}
                {book.isAvailable ? "Tersedia" : "Tidak tersedia"}
              </p>
            </div>

            <div className="mt-8">
              <button
                onClick={() => alert("Buku berhasil dipinjam!")}
                disabled={!book.isAvailable}
            className="w-full sm:w-auto px-8 py-3 rounded-lg font-semibold text-white bg-[#14497d] hover:bg-[#14497d]/80 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                {book.isAvailable ? "Pinjam Buku" : "Tidak Tersedia"}
            </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}