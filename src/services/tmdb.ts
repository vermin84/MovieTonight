import { Movie, MovieResponse } from "@/types/movie";
import axios from "axios";
const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = process.env.EXPO_PUBLIC_TMDB_TOKEN;

if (!TOKEN) {
  throw new Error("TMDB token is missing");
}

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    accept: "application/json",
    "Content-Type": "application/json",
  },
});

export async function getPopularMovies(): Promise<Movie[]> {
  const response = await api.get<MovieResponse>("/movie/popular");
  return response.data.results;
}
