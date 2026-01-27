import '../css/Favorites.css';
import { useMovieContext } from '../contexts/MovieContext.jsx';
import MovieCard from '../components/MovieCard.jsx';

function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div className='favorites'>
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    );
  }else {
  <div className="favorites-empty">
    <h1>Favorites Page</h1>
  </div>
  }
}

export default Favorites;