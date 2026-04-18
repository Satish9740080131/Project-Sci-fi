import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [minRating, setMinRating] = useState('');

  useEffect(() => {
    fetchMovies();
  }, [search, minRating]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (minRating) params.append('minRating', minRating);

      const response = await fetch(`http://localhost:3001/api/movies?${params}`);
      const data = await response.json();
      setMovies(data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="hero-section text-white text-center">
        <div className="container hero-content">
          <h1 className="hero-title mb-4">
            Explore the Universe of<br/>
            <span className="gradient-text"> Sci-Fi Cinema</span>
          </h1>
          <p className="hero-subtitle mb-4">
            Journey through the greatest science fiction films ever created.
            <br />
            From distant galaxies to alternate realities.
          </p>
        </div>
        <div className="hero-gradient-overlay"></div>
      </div>

      <div className="container py-5">
        <SearchBar 
          search={search}
          setSearch={setSearch}
          minRating={minRating}
          setMinRating={setMinRating}
        />

        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : movies.length === 0 ? (
          <div className="text-center py-5">
            <h3>No movies found</h3>
            <p className="text-muted">Try adjusting your search filters</p>
          </div>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {movies.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
