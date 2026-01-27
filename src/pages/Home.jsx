import MovieCard from '../components/MovieCard.jsx'
import { useState, useEffect } from 'react' // this is a hook
import { searchMovies, getPopularMovies } from '../services/api.js';
import '../css/Home.css';
import { use } from 'react';

function Home() {
  const [searchQuery, setSearchQuery] = useState(''); // state for search term
  const [movies, setMovies] = useState([]); // state for movies data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (error) {
        console.error("Error fetching popular movies:", error);
        setError("Failed to load popular movies.");
      } finally {
        setLoading(false);
      }

    };
    loadPopularMovies();
  }, []);

  // const movies = [
  //   { id: 1, title: 'Inception', release_date: '2010', url: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg' },
  //   { id: 2, title: 'The Matrix', release_date: '1999', url: 'https://upload.wikimedia.org/wikipedia/pt/c/c1/The_Matrix_Poster.jpg' },
  //   { id: 3, title: 'Interstellar', release_date: '2014', url: 'https://upload.wikimedia.org/wikipedia/pt/3/3a/Interstellar_Filme.png' },
  //   { id: 4, title: 'The Dark Knight', release_date: '2008', url: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg' },
  //   { id: 5, title: 'Pulp Fiction', release_date: '1994', url: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg' },
  //   { id: 6, title: 'Fight Club', release_date: '1999', url: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg' }
  // ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return
    if (loading) return;
    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (error) {
      console.error("Error searching movies:", error);
      setError("Failed to search movies.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="home">
      <form className="search-form" onSubmit={handleSearch}>
        <input type="text" placeholder="Search movies..." className='search-input' value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        <button type="submit" className='search-button'>Search</button>
      </form>
      {error && <div className='error-message'>{error}</div>}
      {loading ? (
        <div className='loading'><img src="https://cdn.pixabay.com/animation/2023/11/09/03/05/03-05-45-320_512.gif" alt="Loading..." /></div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>)
      }


    </div>
  );
}

export default Home;