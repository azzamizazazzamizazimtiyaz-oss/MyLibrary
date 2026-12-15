function About() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-2xl shadow-sm border">
        <h1 className="text-3xl font-bold text-blue-600">
          About MyLibrary
        </h1>

        <p className="text-gray-600 mt-5 leading-relaxed">
          MyLibrary is a simple digital library application
          designed to help users manage their personal
          book collections.
        </p>

        <h2 className="text-xl font-bold mt-8">
          Our Features
        </h2>

        <ul className="list-disc ml-6 mt-3 space-y-2 text-gray-600">
          <li>View your book collection</li>
          <li>Search and filter books</li>
          <li>Add and delete books</li>
          <li>Save book data automatically</li>
          <li>View library statistics</li>
        </ul>

        <div className="mt-8 p-4 bg-blue-50 rounded-xl">
          <p className="font-semibold text-blue-700">
            MyLibrary — Your Personal Digital Library
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;