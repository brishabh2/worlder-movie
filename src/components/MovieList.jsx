import { Grid, Typography } from '@mui/material';
import MovieCard from './MovieCard';

export default function MovieList({ title, movies, onFavorite, favorites }) {
  if (!movies?.length) return null;

  return (
    <div style={{ marginBottom: 40 }}>
      <Typography variant="h5" sx={{ color: '#e50914', mb: 2 }}>{title}</Typography>
      <Grid container spacing={2}>
        {movies.map((movie) => (
          <Grid item key={movie.id}>
            <MovieCard
              movie={movie}
              onFavorite={onFavorite}
              isFav={favorites.some((fav) => fav.id === movie.id)}
            />
          </Grid>
        ))}
      </Grid>
    </div>
  );
}
