import Button from "@/components/buttons/button";
import MovieCard from "@/components/cards/MovieCard";
import SelectionCard from "@/components/cards/SelectionCard";
import { COLORS } from "@/constants/colors";
import { getPopularMovies } from "@/services/tmdb";
import { Movie } from "@/types/movie";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [mode, setMode] = useState<"solo" | "couple">("solo");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await getPopularMovies();

        setMovies(res);
        setSelectedMovie(res[0] ?? null);
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError("Не удалось загрузить фильмы");
        }

        console.error("Error fetching popular movies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  function handleSelectMovie() {
    if (movies.length === 0) return;
    const randomIndex = Math.floor(Math.random() * movies.length);
    setSelectedMovie(movies[randomIndex]);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MovieTonight</Text>
      <Text style={styles.subtitle}>Поможем подобрать фильм на вечер</Text>
      <View style={styles.teamContainer}>
        <SelectionCard
          title="Один"
          subtitle="Подбор под твой вкус"
          icon="person-outline"
          selected={mode === "solo"}
          onPress={() => setMode("solo")}
        />
        <SelectionCard
          title="Вместе"
          subtitle="Общий подбор для пары"
          icon="people-outline"
          selected={mode === "couple"}
          onPress={() => setMode("couple")}
        />
      </View>
      <View style={styles.searchContainer}>
        <Text style={styles.searchTitle}>Что будем смотреть?</Text>
        <Text style={styles.searchSubtitle}>
          Подберём кино под твоё настроение
        </Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Подобрать фильм с ИИ"
            onPress={() => {}}
            buttonType="primary"
          />
          <Button
            title="Случайный фильм"
            onPress={handleSelectMovie}
            buttonType="secondary"
          />
        </View>
      </View>
      <View style={styles.movieContainer}>
        {loading ? (
          <ActivityIndicator size="large" color={COLORS.accent} />
        ) : error ? (
          <Text style={{ color: COLORS.danger }}>{error}</Text>
        ) : selectedMovie ? (
          <MovieCard movie={selectedMovie} />
        ) : (
          <Text>фильм не найден</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: 12,
    textAlign: "center",
    marginHorizontal: 24,
  },
  searchContainer: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 8,
    marginTop: 24,
    width: "80%",
  },
  searchTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  searchSubtitle: {
    color: COLORS.textSecondary,
    textAlign: "center",
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 16,
    gap: 12,
  },
  teamContainer: {
    paddingHorizontal: 16,
    flexDirection: "row",
    marginTop: 24,
    gap: 12,
  },
  movieContainer: {
    width: "80%",
    minHeight: 220,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
});
