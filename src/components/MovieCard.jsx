import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      {/* Movie Poster */}
      <img
        src={
          movie.Poster && movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />

      {/* Movie Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white truncate">
          {movie.Title}
        </h3>
        <p className="text-gray-400 text-sm">{movie.Year}</p>

        {/* Optional Button */}
        <Link
          to={`/movie/${movie.imdbID}`}
          className="inline-block mt-3 text-sm font-medium text-yellow-400 hover:underline"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
