import { useEffect, useState } from "react";

function OpenLibrary() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(
          "https://openlibrary.org/search.json?q=fiction&limit=5"
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil data buku.");
        }

        const data = await response.json();
        setBooks(data.docs || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  if (loading) {
    return <p className="mt-6">Loading buku...</p>;
  }

  if (error) {
    return <p className="mt-6 text-red-500">{error}</p>;
  }

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-5">
        Discover from Open Library
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {books.map((book) => (
          <div key={book.key} className="bg-white p-5 rounded-xl border">
            <h3 className="font-bold">{book.title}</h3>
            <p className="text-gray-500 mt-2">
              {book.author_name?.[0] || "Unknown Author"}
            </p>
            <p className="text-sm text-gray-400 mt-2">
              {book.first_publish_year || "Year unknown"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OpenLibrary;