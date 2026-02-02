import React, { useEffect, useState } from "react";
import api from "../api";
import "../App.css";

function Movies({ setPage }) {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await api.get("/movies");
        setMovies(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const fetchShows = async (movieId) => {
    if (shows[movieId]) {
      setSelectedMovie(selectedMovie === movieId ? null : movieId);
      return;
    }
    try {
      const res = await api.get(`/shows/movie/${movieId}`);
      setShows(prev => ({ ...prev, [movieId]: res.data }));
      setSelectedMovie(movieId);
    } catch (err) {
      console.error("Error fetching shows:", err);
    }
  };

  if (loading) return <div className="container"><p>Loading movies...</p></div>;

  return (
    <div className="container">
      <h2>Now Showing</h2>
      <div className="movies-grid">
        {movies.map(movie => (
          <div key={movie._id} className="movie-card">
            <div className="movie-poster">
              {movie.poster ? (
                <img src={movie.poster} alt={movie.title} />
              ) : (
                <div className="poster-placeholder">🎬</div>
              )}
            </div>
            <div className="movie-content">
              <h3>{movie.title}</h3>
              <p className="genre"> {movie.genre}</p>
              <p className="duration"> {movie.duration} mins</p>
              <p className="language"> {movie.language}</p>
              <p className="description">{movie.description}</p>
              <button 
                className="btn primary"
                onClick={() => fetchShows(movie._id)}
              >
                {selectedMovie === movie._id ? "Hide Shows" : "View Shows"}
              </button>
            </div>

            {selectedMovie === movie._id && shows[movie._id] && (
              <div className="shows-list">
                <h4>Available Shows</h4>
                {shows[movie._id].length > 0 ? (
                  shows[movie._id].map(show => (
                    <div key={show._id} className="show-item">
                      <div className="show-info">
                        <p className="theatre">{show.theatre}</p>
                        <p className="time">{new Date(show.time).toLocaleString()}</p>
                        <p className="price">₹{show.price}</p>
                        <p className="seats">Available: {100 - show.bookedSeats.length} / 100</p>
                      </div>
                      <button 
                        className="btn primary"
                        onClick={() => {
                          sessionStorage.setItem("selectedShow", JSON.stringify(show));
                          setPage("booking");
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  ))
                ) : (
                  <p>No shows available</p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;