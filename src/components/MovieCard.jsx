import { Card, CardMedia, CardContent, Typography, IconButton } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useNavigate } from 'react-router-dom';

export default function MovieCard({ movie, onFavorite, isFav }) {
  const navigate = useNavigate();
  const imgBase = 'https://image.tmdb.org/t/p/w500';

  return (
    <Card sx={{ maxWidth: 250, bgcolor: '#1e1e1e', color: '#fff', position: 'relative' }}>
      <CardMedia
        component="img"
        image={movie.poster_path ? `${imgBase}${movie.poster_path}` : '/placeholder.jpg'}
        alt={movie.title}
        sx={{ cursor: 'pointer' }}
        onClick={() => navigate(`/movie/${movie.id}`)}
      />
      <CardContent>
        <Typography variant="subtitle1" noWrap>{movie.title}</Typography>
        <IconButton onClick={() => onFavorite(movie)} sx={{ color: isFav ? 'red' : 'white' }}>
          <FavoriteIcon />
        </IconButton>
      </CardContent>
    </Card>
  );
}
