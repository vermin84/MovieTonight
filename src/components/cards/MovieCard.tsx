import { Movie } from "@/types/movie";
import { Image, StyleSheet, Text, View } from "react-native";

type MovieCardProps = {
  movie: Movie;
};

export default function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = "https://image.tmdb.org/t/p/w500";
  return (
    <View>
      {movie.poster_path ? (
        <Image
          source={{ uri: `${posterUrl}${movie.poster_path}` }}
          style={{ width: 100, height: 150 }}
        />
      ) : (
        <View style={styles.poster}>
          <Text>Постер не доступен</Text>
        </View>
      )}
      <Text>{movie.title} </Text>
      <Text>{movie.vote_average.toFixed(1)}</Text>
      <Text>
        {movie.release_date
          ? movie.release_date.split("-")[0]
          : "Дата не доступна"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  poster: {
    width: 100,
    height: 150,
    justifyContent: "center",
    alignItems: "center",
  },
});
