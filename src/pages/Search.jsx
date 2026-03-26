import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API_KEY from "../api";

function Search() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);

  const addToWatchlist = (movie) => {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    if (!watchlist.find((m) => m.imdbID === movie.imdbID)) {
      watchlist.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
      alert("Added to Watchlist ❤️");
    }
  };

  const searchMovies = () => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`)
      .then((res) => setMovies(res.data.Search));
  };

  return (
    <div className="container mt-4">
      <div className="d-flex gap-2">
        <input
          className="form-control rounded-pill"
          placeholder="Search movies..."
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          className="btn btn-warning rounded-pill px-4"
          onClick={searchMovies}
        >
          🔍
        </button>
      </div>

      <div className="row mt-3">
        {movies?.map((movie) => (
          <div className="col-md-3" key={movie.imdbID}>
            <div className="card m-3 shadow-lg border-0 rounded-4 movie-card">
              <img src={movie.Poster} className="card-img-top" />

              <div className="card-body text-center text-dark">
                <h6 className="fw-bold">{movie.Title}</h6>
                <p>{movie.Year}</p>

                <Link
                  to={`/movie/${movie.imdbID}`}
                  className="btn btn-dark btn-sm m-1"
                >
                  Details
                </Link>

                <button
                  className="btn btn-warning btn-sm m-1"
                  onClick={() => addToWatchlist(movie)}
                >
                  ❤️ Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Search;