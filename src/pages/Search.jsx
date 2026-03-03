import { useState } from "react";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const handleSearch = async () => {
    if (!query) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/movies/search?q=${query}`,
      );
      const data = await res.json();
      setResults(data);
    } catch (error) {
      console.log("Error fetching:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] flex flex-col items-center pt-24 text-white">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold mb-10 text-white drop-shadow-[0_6px_12px_rgba(0,0,0,1)]">
        Search Movies 🎬
      </h1>

      {/* Search Bar */}
      <div className="flex gap-4 mb-14">
        <input
          type="text"
          placeholder="Search movie..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-5 py-3 rounded-xl w-80 bg-white text-black placeholder-gray-500 font-medium shadow-lg focus:ring-4 focus:ring-blue-400 outline-none"
        />

        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-200"
        >
          Search
        </button>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-4 w-full max-w-5xl">
        {results.map((movie) => (
          <div
            key={movie._id}
            className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition cursor-pointer shadow-xl border border-white/10"
          >
            <h3 className="font-bold text-2xl text-white mb-2">
              {movie.title}
            </h3>
            <p className="text-gray-300">{movie.description}</p>
            <p className="mt-3 text-[#00A8E1] font-semibold">
              Available On: {movie.platform}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
