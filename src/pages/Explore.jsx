import { useState } from "react";
import BookCard from "../components/BookCard";
import SearchBar from "../components/SearchBar";

function Explore({
    books,
    onDelete,
    onUpdate,
    favorites,
    onToggleFavorite,
  }) {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre =
      genre === "All" || book.genre === genre;

    return matchesSearch && matchesGenre;
  });

  const genres = ["All", ...new Set(books.map((book) => book.genre))];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Explore Books</h1>

      <p className="text-gray-500 mt-2">
        Find your favorite books in MyLibrary.
      </p>

      <div className="mt-6 space-y-4">
        <SearchBar search={search} setSearch={setSearch} />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="p-3 border rounded-xl"
        >
          {genres.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onDelete={onDelete}
            onUpdate={onUpdate}
            isFavorite={favorites.includes(book.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <p className="text-gray-500 mt-8">
          No books found.
        </p>
      )}
    </div>
  );
}

export default Explore;