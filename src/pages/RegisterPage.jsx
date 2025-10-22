import {
  Button,
  TextField,
  Box,
  Typography,
  Paper,
  Stack,
} from "@mui/material";
import { useNavigate, Link } from "react-router-dom";
import useFormInput from "../hooks/useFormInput";
import useLocalStorage from "../hooks/useLocalStorage";

export default function RegisterPage() {
  const navigate = useNavigate();
  const email = useFormInput("");
  const password = useFormInput("");
  const [users, setUsers] = useLocalStorage("users", []);

  const handleRegister = () => {
    if (!email.value || !password.value) return;

    const newUser = { email: email.value, password: password.value };
    setUsers([...users, newUser]);

    navigate("/");
  };

  const handleSocialRegister = (provider) => {
    const socialUser = {
      email: `${provider.toLowerCase()}@mock.com`,
      name: provider,
      social: true,
    };

    setUsers([...users, socialUser]);
    localStorage.setItem("session", JSON.stringify(socialUser));
    navigate("/home");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#141414"
    >
      <Paper sx={{ p: 4, width: 300, bgcolor: "#1e1e1e" }}>
        <Typography variant="h5" mb={2} color="white">
          Register
        </Typography>

        <TextField {...email} label="Email" fullWidth margin="normal" />
        <TextField
          {...password}
          label="Password"
          type="password"
          fullWidth
          margin="normal"
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2, bgcolor: "#e50914" }}
          onClick={handleRegister}
        >
          Register
        </Button>

        <Stack spacing={1} mt={3}>
          <Button
            variant="outlined"
            fullWidth
            sx={{ color: "#4267B2", borderColor: "#4267B2" }}
            onClick={() => handleSocialRegister("Facebook")}
          >
            Register with Facebook
          </Button>
          <Button
            variant="outlined"
            fullWidth
            sx={{ color: "#DB4437", borderColor: "#DB4437" }}
            onClick={() => handleSocialRegister("Google")}
          >
            Register with Google
          </Button>
          <Button
            variant="outlined"
            fullWidth
            sx={{
              color: "#fff",
              borderColor: "#555",
              bgcolor: "#000",
              "&:hover": { bgcolor: "#222", borderColor: "#888" },
            }}
            onClick={() => handleSocialRegister("Apple")}
          >
            Register with Apple
          </Button>
        </Stack>

        <Typography mt={2} color="white" variant="body2">
          Already have an account? <Link to="/">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}
