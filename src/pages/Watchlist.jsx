import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const savedMovies = JSON.parse(localStorage.getItem("watchlist")) || [];
    setMovies(savedMovies);
  }, []);

  const removeMovie = (id) => {
    const updated = movies.filter((movie) => movie.imdbID !== id);
    setMovies(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">❤️ Your Watchlist</h2>

      <div className="row">
        {movies.length === 0 ? (
          <p className="text-center mt-4">No movies added yet</p>
        ) : (
          movies.map((movie) => (
            <div className="col-md-3" key={movie.imdbID}>
              <div className="card m-3 shadow-lg border-0 rounded-4 movie-card">
                <img src={movie.Poster} className="card-img-top" />

                <div className="card-body text-center text-dark">
                  <h6>{movie.Title}</h6>

                  <Link
                    to={`/movie/${movie.imdbID}`}
                    className="btn btn-dark btn-sm m-1"
                  >
                    Details
                  </Link>

                  <button
                    className="btn btn-danger btn-sm m-1"
                    onClick={() => removeMovie(movie.imdbID)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Watchlist;