import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const MOVIES_FILE = resolve(__dirname, "../../movies.json");

export async function loadMovies() {
  const movies = await readFile(MOVIES_FILE, "utf8");
  return JSON.parse(movies);
}

export async function saveMovies(movies) {
  await writeFile(MOVIES_FILE, JSON.stringify(movies, null, 2), "utf8");
}
