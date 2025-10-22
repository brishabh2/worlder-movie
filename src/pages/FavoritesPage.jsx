import Navbar from "../components/Navbar";
import { Container, Typography, Grid } from "@mui/material";
import MovieCard from "../components/MovieCard";
import useLocalStorage from "../hooks/useLocalStorage";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const handleRemove = (movie) => {
    setFavorites(favorites.filter((m) => m.id !== movie.id));
  };

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" sx={{ color: "#e50914", mb: 2 }}>
          Your Favorites
        </Typography>
        <Grid container spacing={2}>
          {favorites.length > 0 ? (
            favorites.map((movie) => (
              <Grid item key={movie.id}>
                <MovieCard movie={movie} onFavorite={handleRemove} isFav />
              </Grid>
            ))
          ) : (
            <Typography color="white">No favorites added yet.</Typography>
          )}
        </Grid>
      </Container>
    </>
  );
}
