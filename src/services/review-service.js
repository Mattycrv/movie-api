import { loadMovies, saveMovies } from "./storage-service.js";
import { createReviewModel } from "../models/review.js";

export async function addReviewToMovie(movieId, reviewData) {
  const movies = await loadMovies();
  const movieFound = movies.find((movie) => movie.id === movieId);

  if (!movieFound) {
    throw new Error("Filme não encontrado.");
  }

  const review = createReviewModel(reviewData);
  movieFound.reviews.push(review);

  const rating = calculateRating(movieFound);
  movieFound.averageRating = rating;

  await saveMovies(movies);

  return review;
}

function calculateRating(movieFound) {
  const total = movieFound.reviews.reduce(
    (sum, review) => sum + review.rating,
    0,
  );

  const movieRating =
    movieFound.reviews.length > 0 ? total / movieFound.reviews.length : 0;

  return movieRating;
}
