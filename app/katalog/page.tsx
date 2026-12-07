
"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import BookCard from "@/components/BookCard";
import BookSkeleton from "@/components/BookSkeleton";
import booksData from "@/data/books.json";

type Book = (typeof booksData)[number];

export default function OPAC() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [books, setBooks] = useState<Book[]>([]);

  // Simulasi pengambilan data asynchronous
  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(booksData);
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // Filter pencarian buku
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-white px-4 py-6 sm:px-6 sm:py-8">

      {/* Judul Halaman */}
      <section className="text-center pt-6 sm:pt-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Katalog Koleksi Buku
        </h1>

        <p className="mt-3 text-gray-600">
          Temukan dan telusuri berbagai koleksi buku digital.
        </p>
      </section>

      {/* Search Bar */}
      <section className="w-full max-w-2xl mx-auto mt-8">
        <SearchBar
          placeholder="Cari judul buku atau nama penulis..."
          onSearchChange={(query) => {
            setSearchQuery(query);
          }}
        />
      </section>

      {/* Daftar Koleksi Buku */}
      <section className="w-full max-w-6xl mx-auto mt-12 sm:mt-16">

        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">
          Daftar Koleksi
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">

          {isLoading ? (
            
            Array.from({ length: 4 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))
          ) : filteredBooks.length > 0 ? (
     
            filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                id={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                nomorpanggil={book.nomorpanggil}
                isAvailable={book.isAvailable}
                image={book.image}
              />
            ))
          ) : (
           
            <p className="col-span-full text-center text-gray-500 py-10">
              Buku yang kamu cari tidak ditemukan.
            </p>
          )}

        </div>
      </section>

    </main>
  );
}
