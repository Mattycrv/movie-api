import { loadMovies } from "./storage-service.js";

export async function getTopRatedMovies() {
  const movies = await loadMovies();
  const topRatedMovies = [...movies].sort((a, b) => {
    if (b.averageRating !== a.averageRating)
      return b.averageRating - a.averageRating;
    return a.title.localeCompare(b.title, "pt-BR");
  });

  return topRatedMovies;
}
