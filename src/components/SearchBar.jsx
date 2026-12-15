function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Cari judul atau penulis buku..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
    />
  );
}

export default SearchBar;