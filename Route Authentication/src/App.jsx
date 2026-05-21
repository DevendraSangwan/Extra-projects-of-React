import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css';

const Home = () => {
  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to MyApp</h1>
        <p>Please login to access the dashboard.</p>
        <Link to="/login" className="btn-secondary">Go to Login</Link>
      </div>
    </div>
  );
};

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">MyApp</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;