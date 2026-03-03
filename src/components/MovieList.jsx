import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies, loading }) => {
  if (loading) {
    return (
      <p className="text-center text-yellow-400 mt-10">Loading movies...</p>
    );
  }

  if (!movies || movies.length === 0) {
    return <p className="text-center text-gray-400 mt-10">No movies found</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
