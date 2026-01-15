import React, { useState } from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies, addMovie }) {
  // Local state for the new movie form
  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 1,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({ ...newMovie, [name]: name === "rating" ? Number(value) : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL) return;
    addMovie(newMovie);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 1 });
  };

  return (
    <div>
      {/* Add New Movie Form */}
      <form className="movie-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={newMovie.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="posterURL"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={newMovie.rating}
          onChange={handleChange}
        />
        <button type="submit">Add Movie</button>
      </form>

      {/* Display Movie Cards */}
      <div className="movie-list">
        {movies.map((movie, index) => (
          <MovieCard key={index} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieList;