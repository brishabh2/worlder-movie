import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('session');
    navigate('/');
  };

  return (
    <AppBar position="sticky" color="default" sx={{ bgcolor: '#141414', color: '#fff' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" component={Link} to="/home" sx={{ textDecoration: 'none', color: '#e50914' }}>
          🎬 MovieStream
        </Typography>
        <div>
          <Button color="inherit" component={Link} to="/favorites">Favorites</Button>
          <Button color="inherit" onClick={handleLogout}>Logout</Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}
