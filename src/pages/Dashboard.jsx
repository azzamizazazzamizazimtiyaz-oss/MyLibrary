import LibraryChart from "../components/LibraryChart";
import StatCard from "../components/StatCard";
import OpenLibrary from "../services/OpenLibrary";

function Dashboard({ books }) {
  const totalBooks = books.length;

  const availableBooks = books.filter(
    (book) => book.status === "Available"
  ).length;

  const borrowedBooks = books.filter(
    (book) => book.status === "Borrowed"
  ).length;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome to MyLibrary!
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your personal digital library.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        <StatCard title="Total Books" value={totalBooks} icon="📚" />
        <StatCard title="Available Books" value={availableBooks} icon="📖" />
        <StatCard title="Borrowed Books" value={borrowedBooks} icon="📕" />
      </div>

      <LibraryChart books={books} />
      
      <OpenLibrary />
    </div>
  );
}

export default Dashboard;