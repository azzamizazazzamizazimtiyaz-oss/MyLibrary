import BookForm from "../components/BookForm";
import BookCard from "../components/BookCard";

function Manage({
    books,
    onAdd,
    onDelete,
    onUpdate,
    favorites,
    onToggleFavorite,
  }) {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Manage Books
      </h1>

      <p className="text-gray-500 mt-2">
        Add and manage your library collection.
      </p>

      <div className="mt-8 max-w-2xl">
        <BookForm onAdd={onAdd} />
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-5">
        Your Collection
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {books.map((book) => (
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
    </div>
  );
}

export default Manage;