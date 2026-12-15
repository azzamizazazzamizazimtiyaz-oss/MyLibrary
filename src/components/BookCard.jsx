
import { Link } from "react-router-dom";

function BookCard({
  book,
  onDelete,
  onUpdate,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <div className="flex justify-between items-start">
        <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
          {book.genre}
        </span>

        <span className="text-sm text-gray-500">
          {book.status}
        </span>
      </div>

      <Link
        to={`/explore/${book.id}`}
        className="text-xl font-bold mt-4 text-blue-600 hover:text-blue-800 block"
      >
        {book.title}
      </Link>

      <p className="text-gray-500 mt-1">{book.author}</p>

      <p className="text-gray-600 text-sm mt-3">
        {book.description}
      </p>

      <div className="flex flex-wrap gap-4 mt-4">
        <button
          onClick={() => {
            const title = prompt("Masukkan judul buku baru:", book.title);

            if (title && title.trim()) {
              onUpdate({ ...book, title: title.trim() });
            }
          }}
          className="text-blue-600 hover:text-blue-800"
        >
          Edit Judul
        </button>

        <button
          onClick={() => onToggleFavorite(book.id)}
          className="text-yellow-500 hover:text-yellow-600"
        >
          {isFavorite ? "⭐ Favorited" : "☆ Add Favorite"}
        </button>

        <button
          onClick={() => onDelete(book.id)}
          className="text-red-500 hover:text-red-700"
        >
          Hapus Buku
        </button>
      </div>
    </div>
  );
}

export default BookCard;
