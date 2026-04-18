import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="brand-icon">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="20" r="18" stroke="url(#gradient)" strokeWidth="2" fill="rgba(102, 126, 234, 0.1)"/>
              <path d="M20 8L22 16L20 24L18 16L20 8Z" fill="url(#gradient)"/>
              <circle cx="20" cy="20" r="3" fill="url(#gradient)"/>
              <path d="M12 20L20 16L28 20L20 24L12 20Z" fill="url(#gradient)" opacity="0.6"/>
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#764ba2"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="brand-text ms-3">
            <div className="brand-title">Sci-Fi Cinema</div>
            <div className="brand-subtitle">Explore the Universe</div>
          </div>
        </Link>
        <div className="nav-glow"></div>
      </div>
    </nav>
  );
}

export default Navbar;
