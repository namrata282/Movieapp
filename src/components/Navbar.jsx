import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/">
          🎬 Movie Explorer
        </Link>

        <div>
          <Link className="btn btn-outline-light m-1" to="/">Home</Link>
          <Link className="btn btn-outline-light m-1" to="/search">Search</Link>
          <Link className="btn btn-outline-light m-1" to="/watchlist">Watchlist</Link>
          <Link className="btn btn-outline-light m-1" to="/about">About</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;