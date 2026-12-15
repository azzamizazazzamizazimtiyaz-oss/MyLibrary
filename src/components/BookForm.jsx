function BookForm({ onAdd }) {
  function handleSubmit(e) {
    e.preventDefault();

    const title = e.target.title.value.trim();
    const author = e.target.author.value.trim();
    const genre = e.target.genre.value.trim();
    const description = e.target.description.value.trim();

    if (!title || !author || !genre || !description) {
      alert("Semua kolom wajib diisi!");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      genre,
      status: "Available",
      description,
    };

    onAdd(newBook);
    e.target.reset();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-sm border space-y-4"
    >
      <h2 className="text-xl font-bold">Tambah Buku</h2>

      <input
        name="title"
        placeholder="Judul buku"
        required
        className="w-full p-3 border rounded-lg"
      />

      <input
        name="author"
        placeholder="Nama penulis"
        required
        className="w-full p-3 border rounded-lg"
      />

      <input
        name="genre"
        placeholder="Genre buku"
        required
        className="w-full p-3 border rounded-lg"
      />

      <textarea
        name="description"
        placeholder="Deskripsi buku"
        required
        className="w-full p-3 border rounded-lg"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
      >
        Tambahkan Buku
      </button>
    </form>
  );
}

export default BookForm;