import { useState } from 'react';
import { Button, TextField, Box, Typography, Paper } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import useFormInput from '../hooks/useFormInput';
import useLocalStorage from '../hooks/useLocalStorage';

export default function LoginPage() {
  const navigate = useNavigate();
  const email = useFormInput('');
  const password = useFormInput('');
  const [users] = useLocalStorage('users', []);
  const [error, setError] = useState('');

  const handleLogin = () => {
    const match = users.find(u => u.email === email.value && u.password === password.value);
    if (match) {
      localStorage.setItem('session', JSON.stringify(match));
      navigate('/home');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#141414">
      <Paper sx={{ p: 4, width: 300, bgcolor: '#1e1e1e' }}>
        <Typography variant="h5" mb={2} color="white">Login</Typography>
        <TextField {...email} label="Email" fullWidth margin="normal" />
        <TextField {...password} label="Password" type="password" fullWidth margin="normal" />
        {error && <Typography color="error" variant="body2">{error}</Typography>}
        <Button variant="contained" fullWidth sx={{ mt: 2, bgcolor: '#e50914' }} onClick={handleLogin}>
          Login
        </Button>
        <Typography mt={2} color="white" variant="body2">
          Don’t have an account? <Link to="/register">Register</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
