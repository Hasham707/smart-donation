import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../api';

const Donations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [donations, setDonations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || '');

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchDonations = async () => {
      setLoading(true);
      try {
        let query = '?';
        if (search) query += `search=${search}&`;
        if (category) query += `category=${category}&`;
        if (condition) query += `condition=${condition}&`;
        
        const res = await api.get(`/donations${query}`);
        setDonations(res.data.data); // Assuming paginated response
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonations();
  }, [searchParams, search, category, condition]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ search, category, condition });
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        {/* Header & Search */}
        <div className="row mb-4 align-items-center">
          <div className="col-md-6 mb-3 mb-md-0">
            <h2 className="fw-bold mb-1">Browse Donations</h2>
            <p className="text-muted mb-0">Find items you need from the community</p>
          </div>
          <div className="col-md-6">
            <form onSubmit={handleSearch} className="d-flex bg-white p-2 rounded-pill shadow-sm">
              <input 
                type="text" 
                className="form-control border-0 shadow-none bg-transparent" 
                placeholder="Search items..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary rounded-pill px-4">Search</button>
            </form>
          </div>
        </div>

        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '100px' }}>
              <h5 className="fw-bold mb-4">Filters</h5>
              
              <div className="mb-4">
                <label className="form-label fw-semibold text-muted small text-uppercase">Category</label>
                <select 
                  className="form-select rounded-3 shadow-none border-light bg-light" 
                  value={category}
                  onChange={(e) => { setCategory(e.target.value); setSearchParams({ search, category: e.target.value, condition }); }}
                >
                  <option value="">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold text-muted small text-uppercase">Condition</label>
                <select 
                  className="form-select rounded-3 shadow-none border-light bg-light"
                  value={condition}
                  onChange={(e) => { setCondition(e.target.value); setSearchParams({ search, category, condition: e.target.value }); }}
                >
                  <option value="">Any Condition</option>
                  <option value="New">New</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Fair">Fair</option>
                  <option value="Poor">Poor</option>
                </select>
              </div>

              <button 
                className="btn btn-outline-secondary w-100 rounded-pill"
                onClick={() => { setSearch(''); setCategory(''); setCondition(''); setSearchParams({}); }}
              >
                Clear Filters
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="col-lg-9">
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status"></div>
                <p className="text-muted mt-3">Loading items...</p>
              </div>
            ) : donations.length > 0 ? (
              <div className="row g-4">
                {donations.map(donation => (
                  <div className="col-md-6 col-lg-4" key={donation.id}>
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-scale fade-in">
                      <div className="position-relative" style={{ height: '200px' }}>
                        <img 
                          src={donation.primary_image ? `http://localhost:8000/storage/${donation.primary_image.image_path}` : 'https://placehold.co/600x400/e2e8f0/64748b?text=No+Image'} 
                          className="w-100 h-100 object-fit-cover" 
                          alt={donation.title} 
                        />
                        <span className="badge bg-white text-dark shadow-sm position-absolute top-0 end-0 m-3 px-3 py-2 rounded-pill">
                          {donation.condition}
                        </span>
                      </div>
                      <div className="card-body p-4">
                        <span className="badge bg-primary-subtle text-primary mb-2">{donation.category?.name}</span>
                        <h5 className="card-title fw-bold text-truncate mb-2">{donation.title}</h5>
                        <p className="text-muted small mb-3"><i className="bi bi-geo-alt me-1"></i>{donation.location}</p>
                        <div className="d-flex align-items-center mt-auto">
                          <img 
                            src={donation.user?.profile_picture ? `http://localhost:8000/storage/${donation.user.profile_picture}` : `https://ui-avatars.com/api/?name=${donation.user?.name}&background=random`} 
                            alt="Donor" 
                            className="rounded-circle me-2" 
                            style={{ width: '28px', height: '28px', objectFit: 'cover' }} 
                          />
                          <small className="text-muted">by {donation.user?.name}</small>
                        </div>
                      </div>
                      <div className="card-footer bg-white border-top-0 p-4 pt-0">
                        <Link to={`/donations/${donation.id}`} className="btn btn-outline-primary w-100 rounded-pill fw-semibold">View Details</Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-5 bg-white rounded-4 shadow-sm">
                <i className="bi bi-search display-1 text-muted opacity-25 mb-3"></i>
                <h4 className="fw-bold">No items found</h4>
                <p className="text-muted">Try adjusting your filters or search criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donations;
