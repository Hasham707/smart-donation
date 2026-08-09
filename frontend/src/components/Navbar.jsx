import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import { BiDonateHeart } from 'react-icons/bi';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light glass-card sticky-top py-3 mb-4">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-primary" to="/">
          <BiDonateHeart size={32} className="me-2" />
          Smart Donation
        </Link>
        <button className="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/donations">Browse Donations</Link></li>
          </ul>
          <div className="d-flex align-items-center gap-2">
            {/* Dark / Light Toggle */}
            <button
              onClick={toggleTheme}
              className="theme-toggle-btn me-3"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark
                ? <><i className="bi bi-sun-fill text-warning"></i> <span className="d-none d-md-inline" style={{fontSize:'0.85rem', color:'#94a3b8'}}>Light</span></>
                : <><i className="bi bi-moon-fill text-primary"></i> <span className="d-none d-md-inline" style={{fontSize:'0.85rem', color:'#64748b'}}>Dark</span></>}
            </button>
            {user ? (
              <div className="dropdown">
                <button className="btn btn-light dropdown-toggle d-flex align-items-center border-0 bg-transparent hover-scale" type="button" data-bs-toggle="dropdown">
                  <img src={user.profile_picture ? `http://localhost:8000/storage/${user.profile_picture}` : `https://ui-avatars.com/api/?name=${user.name}&background=random`} alt="Profile" className="rounded-circle me-2" style={{ width: '35px', height: '35px', objectFit: 'cover' }} />
                  <span className="fw-medium">{user.name}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end border-0 shadow-sm rounded-3 mt-2">
                  <li><Link className="dropdown-item" to="/dashboard"><i className="bi bi-speedometer2 me-2 text-muted"></i> Dashboard</Link></li>
                  <li><Link className="dropdown-item" to="/profile"><i className="bi bi-person me-2 text-muted"></i> Profile</Link></li>
                  {user.role === 'admin' && <li><Link className="dropdown-item" to="/admin"><i className="bi bi-shield-lock me-2 text-muted"></i> Admin Panel</Link></li>}
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i> Logout</button></li>
                </ul>
                <Link to="/post-donation" className="btn btn-primary ms-3 px-4 rounded-pill hover-scale"><i className="bi bi-plus-lg me-1"></i> Donate</Link>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn btn-link text-decoration-none text-dark me-2">Login</Link>
                <Link to="/register" className="btn btn-primary px-4 rounded-pill hover-scale">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
