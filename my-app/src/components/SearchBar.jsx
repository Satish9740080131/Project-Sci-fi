function SearchBar({ search, setSearch, minRating, setMinRating }) {
  return (
    <div className="search-bar mb-4">
      <div className="row g-3">
        <div className="col-md-8">
          <input
            type="text"
            className="form-control form-control-lg"
            placeholder="Search movies by title, director, or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select form-select-lg"
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
          >
            <option value="">All Ratings</option>
            <option value="8.5">8.5+ ⭐</option>
            <option value="8.0">8.0+ ⭐</option>
            <option value="7.5">7.5+ ⭐</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
