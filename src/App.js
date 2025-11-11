import './App.css';
import About from './About';
import Home from './Home';
import Contact from './Contact';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {

  return (<div>
      <Router>
      <nav>
        <Link to="/about" className='navbar-link'>About</Link>
        <Link to="/home" className='navbar-link'>Home</Link>
        <Link to="/contact" className='navbar-link'>Contact</Link>
      </nav>
      <Routes>
        <Route path='/about' element={<About/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      </Router>
    </div>
  );
}

export default App;
