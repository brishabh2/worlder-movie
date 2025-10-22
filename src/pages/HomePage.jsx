import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";
import { getMovies } from "../api/tmdb";
import useLocalStorage from "../hooks/useLocalStorage";
import { Container, Typography, CircularProgress, Box } from "@mui/material";

export default function HomePage() {
  const [popular, setPopular] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const [p, n, u, t] = await Promise.all([
          getMovies.popular(),
          getMovies.nowPlaying(),
          getMovies.upcoming(),
          getMovies.topRated(),
        ]);
        setPopular(p.data.results);
        setNowPlaying(n.data.results);
        setUpcoming(u.data.results);
        setTopRated(t.data.results);
      } catch (err) {
        console.error(err);
        setError("Failed to load movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  useEffect(() => {
    const fetchSearch = async () => {
      if (!searchQuery) {
        setSearchResults([]);
        return;
      }
      try {
        const res = await getMovies.search(searchQuery);
        setSearchResults(res.data.results);
      } catch (err) {
        console.error(err);
        setSearchResults([]);
      }
    };
    fetchSearch();
  }, [searchQuery]);

  const handleFavorite = (movie) => {
    const exists = favorites.find((m) => m.id === movie.id);
    if (exists) {
      setFavorites(favorites.filter((m) => m.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="#141414"
      >
        <CircularProgress color="secondary" />
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        bgcolor="#141414"
      >
        <Typography color="error" variant="h6">
          {error}
        </Typography>
      </Box>
    );
  }

  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {searchQuery ? (
          <>
            {searchResults.length > 0 ? (
              <MovieList
                title={`Search Results for "${searchQuery}"`}
                movies={searchResults}
                onFavorite={handleFavorite}
                favorites={favorites}
              />
            ) : (
              <Typography color="white" variant="body1" sx={{ mt: 2 }}>
                No results found for "{searchQuery}".
              </Typography>
            )}
          </>
        ) : (
          <>
            <MovieList
              title="Popular"
              movies={popular}
              onFavorite={handleFavorite}
              favorites={favorites}
            />
            <MovieList
              title="Now Playing"
              movies={nowPlaying}
              onFavorite={handleFavorite}
              favorites={favorites}
            />
            <MovieList
              title="Upcoming"
              movies={upcoming}
              onFavorite={handleFavorite}
              favorites={favorites}
            />
            <MovieList
              title="Top Rated"
              movies={topRated}
              onFavorite={handleFavorite}
              favorites={favorites}
            />
          </>
        )}
      </Container>
    </>
  );
}
