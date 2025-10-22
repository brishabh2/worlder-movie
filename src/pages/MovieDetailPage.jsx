import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovies } from '../api/tmdb';
import Navbar from '../components/Navbar';
import { Container, Typography, Grid, Chip } from '@mui/material';

export default function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovies.details(id).then((res) => setMovie(res.data));
  }, [id]);

  if (!movie) return null;

  const imgBase = 'https://image.tmdb.org/t/p/w500';

  return (
    <>
      <Navbar />
      <Container sx={{ color: 'white', mt: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <img src={`${imgBase}${movie.poster_path}`} alt={movie.title} width="100%" />
          </Grid>
          <Grid item xs={12} md={8}>
            <Typography variant="h4" color="#e50914">{movie.title}</Typography>
            <Typography variant="body1" sx={{ mt: 2 }}>{movie.overview}</Typography>
            <Typography variant="subtitle1" sx={{ mt: 2 }}>Release: {movie.release_date}</Typography>
            <Typography variant="subtitle1">Rating: {movie.vote_average}</Typography>
            <Typography variant="subtitle1" sx={{ mt: 2 }}>Cast:</Typography>
            {movie.credits?.cast?.slice(0, 10).map((actor) => (
              <Chip key={actor.id} label={actor.name} sx={{ m: 0.5 }} />
            ))}
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
