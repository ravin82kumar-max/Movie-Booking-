import React, { useState } from "react";
import "./App.css";
import Home from "./pages/Home";
import Movies from "./pages/movie";
import Booking from "./pages/booking";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-container">
          {/* <h2 className="nav-title"> ColorCinema</h2> */}
          <div className="nav-links">
            {/* <button 
              onClick={() => setPage("home")}
              className={page === "home" ? "nav-link active" : "nav-link"}
            >
              Home
            </button>
            <button 
              onClick={() => setPage("movies")}
              className={page === "movies" ? "nav-link active" : "nav-link"}
            >
              Movies
            </button>
            <button 
              onClick={() => setPage("booking")}
              className={page === "booking" ? "nav-link active" : "nav-link"}
            >
              My Bookings
            </button> */
            <button 
              onClick={() => setPage("booking")}
              className={page === "booking" ? "nav-link active" : "nav-link"}
            >
              My Bookings
            </button>}
          </div>
        </div>
      </nav>

      {page === "home" && <Home setPage={setPage} />}
      {page === "movies" && <Movies setPage={setPage} />}
      {page === "booking" && <Booking />}

      <footer className="footer">
        <p>&copy; 2026 ColorCinema. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;