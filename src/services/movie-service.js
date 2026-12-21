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

export async function getMovieById(id) {
  const movies = await loadMovies();
  const movieFound = movies.find((movie) => {
    return movie.id === id;
  });

  if (!movieFound) {
    throw new Error("Filme não encontrado.");
  }

  return movieFound;
}

export async function updateMovie(id, updatedData) {
  const movies = await loadMovies();
  const movieIndex = movies.findIndex((movie) => movie.id === id);

  if (movieIndex === -1) {
    throw new Error("Filme não encontrado.");
  }

  const updatedMovie = {
    ...movies[movieIndex],
    ...updatedData,
  };

  movies[movieIndex] = updatedMovie;
  await saveMovies(movies);
  return updatedMovie;
}

export async function removeMovie(id) {
  const movies = await loadMovies();
  const movieFound = movies.find((movie) => movie.id === id);

  if (!movieFound) {
    throw new Error("Filme não encontrado.");
  }

  const movieRemoved = movies.filter((movie) => movie.id !== id);

  await saveMovies(movieRemoved);
  return movieFound;
}
