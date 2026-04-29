import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import DonorsList from './pages/DonorsList';
import AddDonor from './pages/AddDonor';
import DonationsList from './pages/DonationsList';
import AddDonation from './pages/AddDonation';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
  };

  return (
    <Router>
      <div className="app-layout">
        <header>
          <div className="nav-container">
            <Link to="/" className="brand">
              Donation Platform
            </Link>
            <nav>
              <ul className="nav-links">
                {isAuthenticated ? (
                  <>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                    <li><Link to="/donors">Donors</Link></li>
                    <li><Link to="/add-donor">Add Donor</Link></li>
                    <li><Link to="/donations">Donations</Link></li>
                    <li><Link to="/add-donation">Add Donation</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                    <li><button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#4b5563', cursor: 'pointer', fontWeight: 500, fontSize: '0.95rem' }}>Logout</button></li>
                  </>
                ) : (
                  <>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/register">Register</Link></li>
                  </>
                )}
              </ul>
            </nav>
          </div>
        </header>

        <main>
          <Routes>
            {isAuthenticated ? (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/donors" element={<DonorsList />} />
                <Route path="/add-donor" element={<AddDonor />} />
                <Route path="/donations" element={<DonationsList />} />
                <Route path="/add-donation" element={<AddDonation />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            ) : (
              <>
                <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
                <Route path="/register" element={<Register />} />
                <Route path="*" element={<Navigate to="/login" />} />
              </>
            )}
          </Routes>
        </main>

        <footer>
          <p>Donation Management System &copy; 2026</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
