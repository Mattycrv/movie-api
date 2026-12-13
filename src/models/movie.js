import { randomUUID } from "node:crypto";

export function createMovieModel(movieData) {
  const { title, director, releaseYear, genre, watchedAt } = movieData;

  return {
    id: randomUUID(),
    title,
    director,
    releaseYear,
    genre,
    watchedAt,
    reviews: [],
    averageRating: 0,
  };
}
