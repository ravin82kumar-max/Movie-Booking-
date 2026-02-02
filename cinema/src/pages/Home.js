import React from "react";
import "../App.css";

export default function Home({ setPage }) {

  return (
    <header className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">Welcome to ColorCinema</h1>
        <p className="hero-sub">BEST CINEMA , GOOD EXPRICENCE , THANKS FOR YOUR COMING.............!</p>
        <div className="hero-actions">
          <button onClick={() => setPage("movies")} className="btn primary">Browse Movies</button>
          <button onClick={() => setPage("movies")} className="btn outline">Theatres</button>
        </div>
      </div>
      <div className="hero-wave" aria-hidden />
    </header>
  );
}
