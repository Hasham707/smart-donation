import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data);
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleRequestStatus = async (id, status) => {
    try {
      await api.put(`/requests/${id}/status`, { status });
      toast.success(`Request ${status} successfully`);
      // refresh stats
      const res = await api.get('/dashboard/stats');
      setStats(res.data);
    } catch (err) {
      toast.error('Failed to update request');
    }
  };

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        
        {/* Welcome Banner */}
        <div className="card border-0 shadow-sm rounded-4 mb-4 bg-white overflow-hidden fade-in">
          <div className="row g-0">
            <div className="col-md-8 p-4 p-md-5 d-flex flex-column justify-content-center">
              <h2 className="fw-bold mb-2">Welcome back, {user?.name}!</h2>
              <p className="text-muted mb-4">Here's a summary of your donation activity and impact on the community.</p>
              <div>
                <Link to="/post-donation" className="btn btn-primary rounded-pill px-4 shadow-sm hover-scale me-3">
                  <i className="bi bi-plus-lg me-1"></i> Post New Donation
                </Link>
                <Link to="/profile" className="btn btn-outline-secondary rounded-pill px-4 hover-scale">
                  Edit Profile
                </Link>
              </div>
            </div>
            <div className="col-md-4 d-none d-md-block bg-primary-subtle text-center p-4">
              <img src="https://illustrations.popsy.co/amber/success.svg" alt="Welcome" className="img-fluid" style={{ maxHeight: '200px' }} />
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="row g-4 mb-5 fade-in">
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 text-center h-100 hover-scale">
              <div className="display-4 fw-bold text-primary mb-2">{stats.my_donations}</div>
              <p className="text-muted text-uppercase small fw-bold mb-0">Total Donations</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 text-center h-100 hover-scale">
              <div className="display-4 fw-bold text-secondary mb-2">{stats.completed_donations}</div>
              <p className="text-muted text-uppercase small fw-bold mb-0">Completed Claims</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 text-center h-100 hover-scale">
              <div className="display-4 fw-bold text-accent mb-2">{stats.pending_received}</div>
              <p className="text-muted text-uppercase small fw-bold mb-0">Pending Requests</p>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <div className="card border-0 shadow-sm rounded-4 p-4 text-center h-100 hover-scale">
              <div className="display-4 fw-bold text-dark mb-2">
                {stats.average_rating} <i className="bi bi-star-fill fs-4 text-warning"></i>
              </div>
              <p className="text-muted text-uppercase small fw-bold mb-0">Your Rating</p>
            </div>
          </div>
        </div>

        <div className="row g-4 fade-in">
          {/* Recent Received Requests */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-header bg-white border-0 p-4 pb-0 d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">Requests on Your Items</h5>
                <span className="badge bg-primary rounded-pill">{stats.pending_received} Pending</span>
              </div>
              <div className="card-body p-4">
                {stats.recent_received && stats.recent_received.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {stats.recent_received.map(req => (
                      <div className="list-group-item px-0 py-3 border-light" key={req.id}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h6 className="fw-bold mb-0">{req.donation?.title}</h6>
                          <span className={`badge ${req.status === 'pending' ? 'bg-warning' : req.status === 'approved' ? 'bg-success' : 'bg-secondary'}`}>
                            {req.status}
                          </span>
                        </div>
                        <p className="text-muted small mb-2">Requested by {req.requester?.name}</p>
                        <p className="small mb-3 bg-light p-2 rounded-3 text-secondary fst-italic">"{req.message}"</p>
                        
                        {req.status === 'pending' && (
                          <div className="d-flex gap-2">
                            <button onClick={() => handleRequestStatus(req.id, 'approved')} className="btn btn-sm btn-success rounded-pill px-3">Approve</button>
                            <button onClick={() => handleRequestStatus(req.id, 'rejected')} className="btn btn-sm btn-outline-danger rounded-pill px-3">Reject</button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted">
                    <i className="bi bi-inbox fs-1 opacity-25"></i>
                    <p className="mt-2">No requests received yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* My Recent Donations */}
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-header bg-white border-0 p-4 pb-0 d-flex justify-content-between align-items-center">
                <h5 className="fw-bold mb-0">Your Recent Listings</h5>
                <Link to="/donations?user=me" className="btn btn-link btn-sm text-decoration-none">View All</Link>
              </div>
              <div className="card-body p-4">
                {stats.recent_donations && stats.recent_donations.length > 0 ? (
                  <div className="list-group list-group-flush">
                    {stats.recent_donations.map(donation => (
                      <Link to={`/donations/${donation.id}`} className="list-group-item list-group-item-action px-0 py-3 border-light border-0" key={donation.id}>
                        <div className="d-flex align-items-center">
                          <img 
                            src={donation.primary_image ? `http://localhost:8000/storage/${donation.primary_image.image_path}` : 'https://placehold.co/100x100'} 
                            alt={donation.title} 
                            className="rounded-3 me-3 object-fit-cover" 
                            style={{ width: '60px', height: '60px' }} 
                          />
                          <div>
                            <h6 className="fw-bold text-dark mb-1">{donation.title}</h6>
                            <div className="d-flex align-items-center text-muted small">
                              <span className="me-3"><i className="bi bi-tag me-1"></i>{donation.category?.name}</span>
                              <span className={`badge ${donation.availability === 'available' ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'}`}>
                                {donation.availability}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted">
                    <i className="bi bi-box fs-1 opacity-25"></i>
                    <p className="mt-2">You haven't posted any donations yet.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
