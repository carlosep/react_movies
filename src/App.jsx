import { Route, Routes } from 'react-router-dom';
import './css/App.css'
import Home from './pages/Home'
import Favorites from './pages/Favorites.jsx';
import NavBar from './components/NavBar.jsx';
function App() {
  return (
    <div>
      <NavBar />
      <div className="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
