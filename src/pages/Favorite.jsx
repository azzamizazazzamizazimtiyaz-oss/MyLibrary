import { Link } from "react-router-dom";

function Favorite({ books, favorites }) {
  const favoriteBooks = books.filter((book) =>
    favorites.includes(book.id)
  );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        My Favorite Books ⭐
      </h1>

      <p className="text-gray-500 mt-2">
        Your favorite book collection.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        {favoriteBooks.map((book) => (
          <div key={book.id} className="bg-white p-5 rounded-xl border shadow-sm">
            <h2 className="text-xl font-bold text-blue-600">
              {book.title}
            </h2>

            <p className="text-gray-500 mt-2">
              {book.author}
            </p>

            <Link
              to={`/explore/${book.id}`}
              className="inline-block mt-4 text-blue-600 hover:underline"
            >
              Lihat Detail
            </Link>
          </div>
        ))}
      </div>

      {favoriteBooks.length === 0 && (
        <p className="text-gray-500 mt-8">
          Belum ada buku favorit.
        </p>
      )}
    </div>
  );
}

export default Favorite;