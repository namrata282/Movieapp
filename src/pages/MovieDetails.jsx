import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=4303245e&i=${id}`)
      .then((res) => {
        console.log(res.data); // 👈 debug

        if (res.data.Response === "True") {
          setMovie(res.data);
        } else {
          setMovie(null);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  // 🔄 Loading state
  if (!movie)
    return <h3 className="text-center mt-5">Loading or No Data...</h3>;

  return (
    <div className="container mt-5 text-center">
      <h2>{movie.Title}</h2>

      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        className="rounded shadow-lg mb-3"
      />

      <div className="card bg-dark text-white p-3 mt-3">
        <p><b>Year:</b> {movie.Year}</p>
        <p><b>Genre:</b> {movie.Genre}</p>
        <p><b>Actors:</b> {movie.Actors}</p>
        <p><b>IMDB Rating:</b> ⭐ {movie.imdbRating}</p>
        <p><b>Plot:</b> {movie.Plot}</p>
      </div>
    </div>
  );
}

export default MovieDetails;