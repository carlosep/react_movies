import { Route, Routes } from 'react-router-dom';
import { MovieProvider } from './contexts/MovieContext.jsx';
import './css/App.css'
import Home from './pages/Home'
import Favorites from './pages/Favorites.jsx';
import NavBar from './components/NavBar.jsx';
function App() {
  return (
    <MovieProvider>
      <NavBar />
      <div className="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </div>
    </MovieProvider>
  );
}

export default App;
