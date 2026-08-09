import React from 'react';
import { Link } from 'react-router-dom';
import { BiDonateHeart } from 'react-icons/bi';

const Footer = () => {
  return (
    <footer className="bg-white border-top py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <Link className="d-flex align-items-center text-decoration-none mb-3" to="/">
              <BiDonateHeart size={32} className="text-primary me-2" />
              <span className="fs-4 fw-bold text-dark">Smart Donation</span>
            </Link>
            <p className="text-muted">
              Empowering communities by connecting surplus resources with those in need. Join our movement to reduce waste and spread kindness.
            </p>
          </div>
          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/" className="text-decoration-none text-muted">Home</Link></li>
              <li className="mb-2"><Link to="/donations" className="text-decoration-none text-muted">Browse</Link></li>
              <li className="mb-2"><Link to="/login" className="text-decoration-none text-muted">Login</Link></li>
              <li className="mb-2"><Link to="/register" className="text-decoration-none text-muted">Sign Up</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><Link to="/donations?category=books" className="text-decoration-none text-muted">Books & Education</Link></li>
              <li className="mb-2"><Link to="/donations?category=clothes" className="text-decoration-none text-muted">Clothing & Wearables</Link></li>
              <li className="mb-2"><Link to="/donations?category=electronics" className="text-decoration-none text-muted">Electronics</Link></li>
              <li className="mb-2"><Link to="/donations?category=furniture" className="text-decoration-none text-muted">Furniture</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-3">Contact Us</h5>
            <p className="text-muted mb-1"><i className="bi bi-envelope me-2"></i> support@smartdonation.com</p>
            <p className="text-muted mb-1"><i className="bi bi-telephone me-2"></i> +92 300 1234567</p>
            <p className="text-muted"><i className="bi bi-geo-alt me-2"></i> Islamabad, Pakistan</p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-muted fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-muted fs-5"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-muted fs-5"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>
        <div className="border-top pt-4 mt-4 text-center text-muted">
          <small>&copy; {new Date().getFullYear()} Smart Donation Marketplace. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
