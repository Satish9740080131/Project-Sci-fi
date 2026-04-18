import express from 'express';
import cors from 'cors';
import { movies } from './data/movies.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Get all movies with optional filtering
app.get('/api/movies', (req, res) => {
  const { search, year, minRating } = req.query;
  let filtered = [...movies];

  if (search) {
    const searchLower = search.toLowerCase();
    filtered = filtered.filter(m => 
      m.title.toLowerCase().includes(searchLower) ||
      m.description.toLowerCase().includes(searchLower) ||
      m.director.toLowerCase().includes(searchLower)
    );
  }

  if (year) {
    filtered = filtered.filter(m => m.year === parseInt(year));
  }

  if (minRating) {
    filtered = filtered.filter(m => m.rating >= parseFloat(minRating));
  }

  res.json(filtered);
});

// Get single movie by ID
app.get('/api/movies/:id', (req, res) => {
  const movie = movies.find(m => m.id === parseInt(req.params.id));
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).json({ error: 'Movie not found' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Sci-Fi Movies API running on http://localhost:${PORT}`);
});
