const BASE_URL = "https://api.themoviedb.org/3";
const TOKEN = process.env.EXPO_PUBLIC_TMDB_TOKEN;

if (!TOKEN) {
  throw new Error("TMDB token is missing");
}
