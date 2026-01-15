import React, { useState } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import "./App.css";

function App() {
  // Initial movie list
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A mind-bending thriller by Christopher Nolan.",
      posterURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn-RAsy2qBPpEqPIjqr6v98K3T7BzX1Lh0Atx51zCjKAJjtpArj8qS&usqp=CAE&s",
      rating: 5,
    },
    {
      title: "Stranger Things",
      description: "Mystery and sci-fi in Hawkins.",
      posterURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH5DDPytzf0aqO2itMEU3wRt-enq4-zxQ7SMU1k1Z_-qWF4673ND8Lan8&s",
      rating: 4,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRating, setSearchRating] = useState(0);

  // Add a new movie
  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  // Filter movies based on title and rating
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      movie.rating >= searchRating
  );

  return (
    <div className="App">
      <h1>My Movie App 🎬</h1>

      <Filter
        setSearchTitle={setSearchTitle}
        setSearchRating={setSearchRating}
      />

      <MovieList movies={filteredMovies} addMovie={addMovie} />
    </div>
  );
}

export default App;
