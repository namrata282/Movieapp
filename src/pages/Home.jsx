import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [movies, setMovies] = useState([]);

  // ❤️ Add to Watchlist
  const addToWatchlist = (movie) => {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

    if (!watchlist.find((m) => m.imdbID === movie.imdbID)) {
      watchlist.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
      alert("Added to Watchlist ❤️");
    }
  };

  useEffect(() => {
    Promise.all([
      axios.get(`https://www.omdbapi.com/?apikey=4303245e&s=batman`),
      axios.get(`https://www.omdbapi.com/?apikey=4303245e&s=spiderman`),
      axios.get(`https://www.omdbapi.com/?apikey=4303245e&s=harry`)
    ])
      .then(([res1, res2, res3]) => {
        const allMovies = [
          ...(res1.data.Search || []),
          ...(res2.data.Search || []),
          ...(res3.data.Search || [])
        ];
        setMovies(allMovies);
      })
      .catch((err) => console.log(err));
  }, []);

  if (!movies || movies.length === 0)
    return <h3 className="text-center mt-5">Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2 className="text-center">🎬 Popular Movies</h2>

      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-3" key={movie.imdbID}>
            <div className="card m-3 shadow-lg border-0 rounded-4 movie-card">
              
              {/* Handle missing image */}
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450"
                }
                className="card-img-top rounded-top-4"
              />

              <div className="card-body text-center text-dark">
                <h6 className="fw-bold">{movie.Title}</h6>
                <p>{movie.Year}</p>

                {/* 🎬 DETAILS BUTTON */}
                <Link
                  to={`/movie/${movie.imdbID}`}
                  className="btn btn-dark btn-sm m-1"
                >
                  Details
                </Link>

                {/* ❤️ WATCHLIST BUTTON */}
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

export default Home;