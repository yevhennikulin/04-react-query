import axios from "axios";
import type { Movie } from "../types/movie";

export interface TMDBResponse {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
}

const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

export async function fetchMovies(
  query: string,
  page: number = 1,
): Promise<TMDBResponse> {
  const response = await axios.get<TMDBResponse>(`${BASE_URL}/search/movie`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
    },
    params: {
      query,
      page,
    },
  });
  return response.data;
}
