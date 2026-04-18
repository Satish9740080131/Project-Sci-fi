import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  return (
    <div className="col">
      <div className="card h-100 movie-card">
        <img 
          src={movie.poster} 
          className="card-img-top" 
          alt={movie.title}
          style={{ height: '400px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{movie.title}</h5>
          <p className="text-muted mb-2">
            {movie.year} • {movie.director}
          </p>
          <div className="mb-2">
            <span className="badge bg-warning text-dark">
              ⭐ {movie.rating}
            </span>
          </div>
          <p className="card-text flex-grow-1">
            {movie.description.substring(0, 120)}...
          </p>
          <Link to={`/movie/${movie.id}`} className="btn btn-primary mt-auto">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
