import MovieCard from '../components/MovieCard.jsx'

function Home() {
  const movies = [
    { id: 1, title: 'Inception', release_date: '2010', url: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg' },
    { id: 2, title: 'The Matrix', release_date: '1999', url: 'https://upload.wikimedia.org/wikipedia/pt/c/c1/The_Matrix_Poster.jpg' },
    { id: 3, title: 'Interstellar', release_date: '2014', url: 'https://upload.wikimedia.org/wikipedia/pt/3/3a/Interstellar_Filme.png' },
    { id: 4, title: 'The Dark Knight', release_date: '2008', url: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg' },
    { id: 5, title: 'Pulp Fiction', release_date: '1994', url: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg' },
    { id: 6, title: 'Fight Club', release_date: '1999', url: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg' }
  ];

  const handleSearch = (event) => {

  }

  return (
    <div className="home">
      <form className="search-form" onSubmit={handleSearch}>
        <input type="text" placeholder="Search movies..." className='search-input'/>
        <button type="submit" className='search-button'>Search</button>
        </form>
      <div className="movie-grid">
       {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
       ))}
      </div>
    </div>
  );
}

export default Home;