import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import BookTable from './pages/BookTable';
import ViewBookings from './pages/ViewBookings';
import About from './pages/About';
import Review from './pages/Review';

function App() {
  return (
    <BrowserRouter>
      
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/book">Book Table</Link>
          </li>
          <li>
            <Link to="/view">View Bookings</Link>
          </li>
          <li>
  <Link to="/about">About Us</Link>
</li>
<li>
  <Link to="/review">Reviews</Link>
</li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/book" element={<BookTable />}></Route>
        <Route path="/view" element={<ViewBookings />}></Route>
        <Route path="/about" element={<About />}></Route>
<Route path="/review" element={<Review />}></Route>
      </Routes>

    </BrowserRouter>
  );
}

export default App;