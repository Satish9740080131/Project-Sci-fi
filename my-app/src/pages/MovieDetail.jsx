import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/movies/${id}`);
      const data = await response.json();
      setMovie(data);
    } catch (error) {
      console.error('Error fetching movie:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container py-5 text-center">
        <h2>Movie not found</h2>
        <Link to="/" className="btn btn-primary mt-3">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <div className="container py-5">
        <Link to="/" className="btn btn-outline-primary mb-4">
          ← Back to Movies
        </Link>
        
        <div className="row">
          <div className="col-md-4">
            <img 
              src={movie.poster} 
              alt={movie.title}
              className="img-fluid rounded shadow-lg"
            />
          </div>
          
          <div className="col-md-8">
            <h1 className="display-4 mb-3">{movie.title}</h1>
            
            <div className="mb-4">
              <span className="badge bg-warning text-dark fs-5 me-2">
                ⭐ {movie.rating}
              </span>
              <span className="text-muted fs-5">{movie.year}</span>
            </div>

            <div className="mb-4">
              <h5>Director</h5>
              <p className="lead">{movie.director}</p>
            </div>

            <div className="mb-4">
              <h5>Synopsis</h5>
              <p className="lead">{movie.description}</p>
            </div>

            <div className="mb-4">
              <h5>Themes</h5>
              <div className="d-flex flex-wrap gap-2">
                {movie.themes.map((theme, index) => (
                  <span key={index} className="badge bg-primary fs-6">
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
