import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const API_KEY = "YOUR_API_KEY_HERE";

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
      );
      const data = await res.json();
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  if (!movie)
    return (
      <h1 className="min-h-screen flex justify-center items-center text-white text-3xl bg-gray-900">
        Loading...
      </h1>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10 flex flex-col items-center">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-white mb-8 drop-shadow-[0_3px_10px_rgba(0,0,0,0.8)] text-center">
        {movie.title}
      </h1>

      {/* Poster */}
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="rounded-xl shadow-2xl w-64 mb-8 border-2 border-white/10"
      />

      {/* Ratings & Release */}
      <div className="text-center mb-6 space-y-1">
        <p className="text-[#00A8E1] text-xl font-semibold">
          ⭐ Rating: {movie.vote_average}
        </p>
        <p className="text-white/80">📅 Release Date: {movie.release_date}</p>
      </div>

      {/* Overview */}
      <p className="max-w-2xl text-lg text-center text-gray-300 mb-10 leading-relaxed">
        {movie.overview}
      </p>

      <hr className="border-gray-700 w-full my-8" />

      {/* OTT Availability Heading */}
      <h2 className="text-3xl font-bold mb-4 text-[#00A8E1]">Available On 🛜</h2>

      <div className="bg-gray-800 p-6 rounded-xl shadow-lg border border-white/10 text-center w-full max-w-md">
        <p className="text-gray-300">
          🎯 OTT platforms will load from backend here...
        </p>
        <p className="text-sm text-gray-500 mt-1">
          (Netflix / Prime Video / Hotstar etc...)
        </p>
      </div>
    </div>
  );
}
