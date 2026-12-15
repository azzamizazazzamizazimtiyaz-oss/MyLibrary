import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-7xl font-bold text-blue-600">
        404
      </h1>

      <p className="text-gray-500 mt-4">
        Oops! Page not found.
      </p>

      <Link
        to="/"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;