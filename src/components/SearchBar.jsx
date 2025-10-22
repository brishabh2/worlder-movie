import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchBar({ value, onChange }) {
  return (
    <TextField
      variant="outlined"
      placeholder="Search movies..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      fullWidth
      sx={{ input: { color: "white" }, mb: 4 }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon sx={{ color: "white" }} />
          </InputAdornment>
        ),
      }}
    />
  );
}
