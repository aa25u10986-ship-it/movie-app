import { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "3b176d7e";
const DEFAULT_QUERY = "action";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [error, setError] = useState("");
  const [activeGenre, setActiveGenre] = useState("Action");
  const genres = ["Action", "Drama", "Comedy", "Thriller", "Romance", "Sci-Fi"];

  // 🔍 Fetch movies
  const searchMovies = async (searchQuery = query, genreSearch = false) => {
    const term = searchQuery.trim();
    if (!term) return;

    try {
      setError("");
      setQuery(term);

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(term)}`
      );

      const data = await res.json();

      if (data.Response === "False") {
        setError(data.Error);
        setMovies([]);
      } else {
        setMovies(data.Search);
        setActiveGenre(genreSearch ? term : "");
      }
    } catch (err) {
      setError("Network error. Please check your connection.");
      setMovies([]);
    }
  };

  // 🎬 Fetch movie details
  const getMovieDetails = async (id) => {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
    );
    const data = await res.json();
    setSelectedMovie(data);
  };

  const selectGenre = (genre) => {
    setActiveGenre(genre);
    setQuery(genre);
    searchMovies(genre, true);
  };

  useEffect(() => {
    searchMovies(DEFAULT_QUERY, true);
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchMovies();
    }
  };

  return (
    <div className="app">
      {/* AKT Movies Header */}
      <header className="akt-header">
        <div className="header-content">
          <h1 className="logo">🎬 AKT MOVIES</h1>
          <nav className="nav-menu">
            <a href="#home">Home</a>
            <a href="#trending">Trending</a>
            <a href="#mylist">My List</a>
          </nav>
        </div>
      </header>

      {/* AKT Movies Hero Banner with Search */}
      <div className="hero-banner">
        <div className="hero-content">
          <h2 className="hero-title">Welcome to AKT Movies</h2>
          <p className="hero-subtitle">Discover your next favorite movie</p>
          
          {/* 🔍 AKT-style Search */}
          <div className="akt-search">
            <input
              type="text"
              placeholder="Search for movies, shows, people..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyPress}
              className="search-input"
            />
            <button onClick={() => searchMovies()} className="search-button">Search</button>
          </div>

          <div className="genre-bar">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`genre-button ${activeGenre === genre ? "active" : ""}`}
                onClick={() => selectGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ❌ Error Message */}
      {error && <p className="error-message">{error}</p>}

      {/* 🎥 Movie Results Section */}
      {movies.length > 0 && (
        <div className="results-section">
          <h2 className="section-title">
            {activeGenre ? `${activeGenre} Movies` : query ? `Results for "${query}"` : "Search Results"}
          </h2>
          <div className="movies-container">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="movie-card"
                onClick={() => getMovieDetails(movie.imdbID)}
              >
                <div className="card-image-wrapper">
                  <img 
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
                    alt={movie.Title} 
                    className="card-image"
                  />
                  <div className="card-overlay">
                    <button className="play-button">▶ Play</button>
                  </div>
                </div>
                <div className="card-info">
                  <h3 className="card-title">{movie.Title}</h3>
                  <p className="card-year">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 📄 Movie Details Modal */}
      {selectedMovie && (
        <div className="modal-overlay" onClick={() => setSelectedMovie(null)}>
          <div className="akt-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMovie(null)}>✕</button>
            
            <div className="modal-content">
              <img 
                src={selectedMovie.Poster !== "N/A" ? selectedMovie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
                alt={selectedMovie.Title} 
                className="modal-poster"
              />
              
              <div className="modal-details">
                <h2 className="modal-title">{selectedMovie.Title}</h2>
                
                <div className="rating-badge">
                  <span className="rating-star">⭐</span>
                  <span className="rating-value">{selectedMovie.imdbRating || "N/A"}</span>
                </div>

                <div className="movie-meta">
                  <span className="meta-item">{selectedMovie.Year}</span>
                  <span className="meta-item">{selectedMovie.Runtime || "N/A"}</span>
                  <span className="meta-item">{selectedMovie.Rated || "N/A"}</span>
                </div>

                <div className="modal-actions">
                  <button className="btn-play">▶ Play</button>
                  <button className="btn-mylist">+ My List</button>
                </div>

                <p className="modal-plot">{selectedMovie.Plot}</p>

                <div className="modal-metadata">
                  <div className="metadata-group">
                    <span className="metadata-label">Director:</span>
                    <span className="metadata-value">{selectedMovie.Director}</span>
                  </div>
                  <div className="metadata-group">
                    <span className="metadata-label">Cast:</span>
                    <span className="metadata-value">{selectedMovie.Actors}</span>
                  </div>
                  <div className="metadata-group">
                    <span className="metadata-label">Genre:</span>
                    <span className="metadata-value">{selectedMovie.Genre}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App