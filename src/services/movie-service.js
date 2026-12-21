import { createMovieModel } from "../models/movie.js";
import { loadMovies, saveMovies } from "./storage-service.js";

export async function addMovie(movie) {
  const movies = await loadMovies();
  const exists = movies.some((existingMovie) => {
    return (
      existingMovie.title.trim().toLowerCase() ===
        movie.title.trim().toLowerCase() &&
      existingMovie.director.trim().toLowerCase() ===
        movie.director.trim().toLowerCase()
    );
  });

  if (exists) {
    throw new Error("Este filme já está cadastrado.");
  }

  const newMovie = createMovieModel(movie);

  movies.push(newMovie);

  await saveMovies(movies);
  return newMovie;
}

export async function getAllMovies() {
  const movies = await loadMovies();
  return movies;
}
