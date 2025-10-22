import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdb = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

export const getMovies = {
  popular: () => tmdb.get('/movie/popular'),
  nowPlaying: () => tmdb.get('/movie/now_playing'),
  upcoming: () => tmdb.get('/movie/upcoming'),
  topRated: () => tmdb.get('/movie/top_rated'),
  search: (query) => tmdb.get('/search/movie', { params: { query } }),
  details: (id) => tmdb.get(`/movie/${id}`, { params: { append_to_response: 'videos,credits' } }),
};
