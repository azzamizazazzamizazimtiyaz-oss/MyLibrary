import { Link, useParams } from "react-router-dom";

function BookDetail({ books }) {
  const { id } = useParams();

  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold">Book Not Found</h1>
        <Link to="/explore" className="text-blue-600 mt-4 inline-block">
          Back to Explore
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/explore" className="text-blue-600">
        ← Back to Explore
      </Link>

      <div className="bg-white p-8 rounded-2xl shadow-sm border mt-6">
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
          {book.genre}
        </span>

        <h1 className="text-3xl font-bold mt-5">
          {book.title}
        </h1>

        <p className="text-gray-500 mt-2">
          Written by {book.author}
        </p>

        <p className="mt-6 text-gray-700">
          {book.description}
        </p>

        <p className="mt-5 font-semibold">
          Status: {book.status}
        </p>
      </div>
    </div>
  );
}

export default BookDetail;