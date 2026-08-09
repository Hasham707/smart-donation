import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catsRes, featRes, statsRes] = await Promise.all([
          api.get('/categories'),
          api.get('/donations/featured'),
          api.get('/donations/stats')
        ]);
        setCategories(catsRes.data);
        setFeatured(featRes.data);
        setStats(statsRes.data);
      } catch (err) {
        console.error('Error fetching home data', err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="position-relative py-5 overflow-hidden" style={{ background: 'linear-gradient(135deg, #e0e7ff 0%, #f8fafc 100%)' }}>
        <div className="container py-5 my-5 position-relative z-1">
          <div className="row align-items-center">
            <div className="col-lg-6 fade-in">
              <h1 className="display-4 fw-bold text-dark mb-4">
                Give Your Items a <span className="text-primary">Second Life</span>
              </h1>
              <p className="lead text-muted mb-4 pe-lg-5">
                Join our community-driven marketplace to donate unused items to those who need them. Reduce waste, help others, and make a real difference today.
              </p>
              <div className="d-flex gap-3">
                <Link to="/donations" className="btn btn-primary btn-lg rounded-pill px-4">Browse Items</Link>
                <Link to="/post-donation" className="btn btn-outline-primary btn-lg rounded-pill px-4">Donate Now</Link>
              </div>
            </div>
            <div className="col-lg-6 d-none d-lg-block fade-in">
              <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Donation" className="img-fluid rounded-4 shadow-lg hover-scale" />
            </div>
          </div>
        </div>
        {/* Decorative Blobs */}
        <div className="position-absolute top-0 end-0 translate-middle z-0" style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(37,99,235,0.1) 0%, rgba(255,255,255,0) 70%)' }}></div>
        <div className="position-absolute bottom-0 start-0 translate-middle z-0" style={{ width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(16,185,129,0.1) 0%, rgba(255,255,255,0) 70%)' }}></div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-5 bg-white border-top border-bottom">
          <div className="container">
            <div className="row g-4 text-center">
              <div className="col-md-3 col-6">
                <h2 className="display-5 fw-bold text-primary">{stats.total_donations}</h2>
                <p className="text-muted text-uppercase fw-semibold mb-0">Total Items Donated</p>
              </div>
              <div className="col-md-3 col-6">
                <h2 className="display-5 fw-bold text-secondary">{stats.completed}</h2>
                <p className="text-muted text-uppercase fw-semibold mb-0">Successful Claims</p>
              </div>
              <div className="col-md-3 col-6">
                <h2 className="display-5 fw-bold text-accent">{stats.available}</h2>
                <p className="text-muted text-uppercase fw-semibold mb-0">Items Available</p>
              </div>
              <div className="col-md-3 col-6">
                <h2 className="display-5 fw-bold text-dark">{stats.total_users}</h2>
                <p className="text-muted text-uppercase fw-semibold mb-0">Community Members</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Categories */}
      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Browse by Category</h2>
            <p className="text-muted">Find exactly what you're looking for</p>
          </div>
          <div className="row g-4">
            {categories.slice(0, 8).map(cat => (
              <div className="col-lg-3 col-md-4 col-6" key={cat.id}>
                <Link to={`/donations?category=${cat.id}`} className="text-decoration-none">
                  <div className="card border-0 shadow-sm text-center p-4 hover-scale rounded-4 h-100">
                    <div className="mb-3">
                      <i className={`bi ${cat.icon} fs-1 text-primary`}></i>
                    </div>
                    <h5 className="text-dark fw-semibold mb-1">{cat.name}</h5>
                    <small className="text-muted">{cat.donations_count} items</small>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Donations */}
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <h2 className="fw-bold">Recently Added Items</h2>
              <p className="text-muted mb-0">Discover fresh donations from your community</p>
            </div>
            <Link to="/donations" className="btn btn-outline-primary d-none d-md-block rounded-pill px-4">View All</Link>
          </div>
          <div className="row g-4">
            {featured.map(donation => (
              <div className="col-lg-3 col-md-6" key={donation.id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-scale">
                  <div className="position-relative" style={{ height: '200px' }}>
                    <img 
                      src={donation.primary_image ? `http://localhost:8000/storage/${donation.primary_image.image_path}` : 'https://placehold.co/600x400/e2e8f0/64748b?text=No+Image'} 
                      className="w-100 h-100 object-fit-cover" 
                      alt={donation.title} 
                    />
                    <span className="badge bg-secondary position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill">
                      {donation.condition}
                    </span>
                  </div>
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-light text-primary">{donation.category?.name}</span>
                      <small className="text-muted"><i className="bi bi-geo-alt me-1"></i>{donation.location}</small>
                    </div>
                    <h5 className="card-title fw-bold text-truncate mb-3">{donation.title}</h5>
                    <div className="d-flex align-items-center mt-auto">
                      <img 
                        src={donation.user?.profile_picture ? `http://localhost:8000/storage/${donation.user.profile_picture}` : `https://ui-avatars.com/api/?name=${donation.user?.name}&background=random`} 
                        alt="Donor" 
                        className="rounded-circle me-2" 
                        style={{ width: '32px', height: '32px', objectFit: 'cover' }} 
                      />
                      <small className="text-muted">by {donation.user?.name}</small>
                    </div>
                  </div>
                  <div className="card-footer bg-white border-top-0 p-4 pt-0">
                    <Link to={`/donations/${donation.id}`} className="btn btn-light w-100 fw-semibold">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-4 d-block d-md-none">
            <Link to="/donations" className="btn btn-outline-primary rounded-pill px-4">View All Items</Link>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-5 text-white text-center position-relative" style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)' }}>
        <div className="container py-5">
          <h2 className="display-5 fw-bold mb-4">Have Items You No Longer Need?</h2>
          <p className="lead mb-5 opacity-75">Someone in your community could use it. List it in minutes and make a difference.</p>
          <Link to="/post-donation" className="btn btn-accent btn-lg rounded-pill px-5 py-3 shadow-lg hover-scale fw-bold">Donate an Item Today</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
