import Favorite from "./pages/Favorite";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Explore from "./pages/Explore";
import BookDetail from "./pages/BookDetail";
import Manage from "./pages/Manage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

import initialBooks from "./data/initialBooks";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [books, setBooks] = useLocalStorage(
    "mylibrary-books",
    initialBooks
  );

  const [favorites, setFavorites] = useLocalStorage(
    "mylibrary-favorites",
    []
  );

  function addBook(newBook) {
    setBooks([...books, newBook]);
  }

  function updateBook(updatedBook) {
  setBooks(
    books.map((book) =>
      book.id === updatedBook.id ? updatedBook : book
    )
  );
  }

  function toggleFavorite(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  }

  function deleteBook(id) {
    const confirmDelete = window.confirm(
      "Yakin ingin menghapus buku ini?"
    );

    if (confirmDelete) {
      setBooks(books.filter((book) => book.id !== id));
    }
  }

  return (
    <BrowserRouter>
      <Navbar favorites={favorites} />

      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route
            path="/"
            element={<Dashboard books={books} />}
          />

          <Route
            path="/explore"
            element={
              <Explore
                books={books}
                onDelete={deleteBook}
                onUpdate={updateBook}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route
            path="/explore/:id"
            element={<BookDetail books={books} />}
          />

          <Route
            path="/manage"
            element={
              <Manage
                books={books}
                onAdd={addBook}
                onDelete={deleteBook}
                onUpdate={updateBook}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

          <Route path="/about" element={<About />} />

          <Route
            path="/favorite"
            element={
              <Favorite
                books={books}
                favorites={favorites}
              />
            }
          />  

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;