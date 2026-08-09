import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const DonationDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [donation, setDonation] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestMessage, setRequestMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await api.get(`/donations/${id}`);
        setDonation(res.data.donation);
        setRelated(res.data.related);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleRequest = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    
    setSubmitting(true);
    try {
      await api.post('/requests', { donation_id: id, message: requestMessage });
      toast.success('Request sent successfully!');
      setRequestMessage('');
      // close modal logic usually goes here if using Bootstrap JS programmatically
      const modal = window.bootstrap.Modal.getInstance(document.getElementById('requestModal'));
      if (modal) modal.hide();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFavorite = async () => {
    if (!user) return navigate('/login');
    try {
      const res = await api.post('/favorites/toggle', { donation_id: id });
      toast.success(res.data.message);
    } catch (err) {
      toast.error('Action failed');
    }
  };

  if (loading) return <div className="text-center py-5 mt-5"><div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}}></div></div>;
  if (!donation) return <div className="text-center py-5 mt-5"><h4>Donation not found</h4></div>;

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="row bg-white rounded-4 shadow-sm overflow-hidden mb-5 fade-in">
          {/* Images Section */}
          <div className="col-lg-6 p-0 border-end">
            <div className="h-100 position-relative">
              <img 
                src={donation.images && donation.images.length > 0 
                  ? `http://localhost:8000/storage/${donation.images[0].image_path}` 
                  : 'https://placehold.co/800x600/e2e8f0/64748b?text=No+Image'} 
                className="w-100 h-100 object-fit-cover" 
                style={{ minHeight: '400px' }}
                alt={donation.title} 
              />
              <span className="badge bg-white text-dark shadow-sm position-absolute top-0 start-0 m-4 px-3 py-2 rounded-pill fs-6">
                {donation.condition}
              </span>
            </div>
          </div>

          {/* Details Section */}
          <div className="col-lg-6 p-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill">{donation.category?.name}</span>
              <button className="btn btn-light rounded-circle shadow-sm" onClick={handleFavorite} title="Add to Favorites">
                <i className="bi bi-heart text-danger"></i>
              </button>
            </div>
            
            <h1 className="fw-bold mb-3">{donation.title}</h1>
            
            <div className="d-flex align-items-center mb-4 text-muted">
              <span className="me-4"><i className="bi bi-geo-alt me-2"></i>{donation.location}</span>
              <span className="me-4"><i className="bi bi-box-seam me-2"></i>Qty: {donation.quantity}</span>
              <span><i className="bi bi-truck me-2"></i>{donation.pickup_option}</span>
            </div>

            <div className="mb-4">
              <h5 className="fw-bold mb-2">Description</h5>
              <p className="text-muted lh-lg">{donation.description}</p>
            </div>

            <hr className="my-4" />

            {/* Donor Info */}
            <div className="d-flex align-items-center justify-content-between mb-4 bg-light p-3 rounded-4">
              <div className="d-flex align-items-center">
                <img 
                  src={donation.user?.profile_picture ? `http://localhost:8000/storage/${donation.user.profile_picture}` : `https://ui-avatars.com/api/?name=${donation.user?.name}&background=random`} 
                  alt="Donor" 
                  className="rounded-circle me-3" 
                  style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                />
                <div>
                  <h6 className="fw-bold mb-0 text-dark">Donated by {donation.user?.name}</h6>
                  <small className="text-muted">Member since {new Date(donation.user?.created_at).getFullYear()}</small>
                </div>
              </div>
              <Link to={`/users/${donation.user?.id}`} className="btn btn-outline-secondary rounded-pill btn-sm px-3">View Profile</Link>
            </div>

            {/* Action Buttons */}
            {user?.id === donation.user_id ? (
              <div className="alert alert-info border-0 rounded-4">
                <i className="bi bi-info-circle me-2"></i> This is your donation. You can manage it from your dashboard.
              </div>
            ) : (
              <button 
                className="btn btn-primary w-100 py-3 rounded-pill fw-bold fs-5 shadow-sm hover-scale"
                data-bs-toggle="modal" 
                data-bs-target="#requestModal"
                disabled={donation.availability !== 'available'}
              >
                {donation.availability === 'available' ? 'Request This Item' : 'Currently Unavailable'}
              </button>
            )}
          </div>
        </div>

        {/* Related Items */}
        {related.length > 0 && (
          <div className="mt-5 pt-4">
            <h3 className="fw-bold mb-4">Similar Items</h3>
            <div className="row g-4">
              {related.map(item => (
                <div className="col-lg-3 col-md-6" key={item.id}>
                  <Link to={`/donations/${item.id}`} className="text-decoration-none">
                    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden hover-scale">
                      <div style={{ height: '180px' }}>
                        <img 
                          src={item.primary_image ? `http://localhost:8000/storage/${item.primary_image.image_path}` : 'https://placehold.co/400x300'} 
                          className="w-100 h-100 object-fit-cover" alt={item.title} 
                        />
                      </div>
                      <div className="card-body p-3">
                        <h6 className="fw-bold text-dark text-truncate mb-1">{item.title}</h6>
                        <small className="text-muted"><i className="bi bi-geo-alt me-1"></i>{item.location}</small>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Request Modal */}
      <div className="modal fade" id="requestModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow rounded-4">
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title fw-bold">Request Donation</h5>
              <button type="button" className="btn-close shadow-none" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body p-4">
              <p className="text-muted mb-4">Send a message to the donor explaining why you need this item. Be polite and clear.</p>
              <form onSubmit={handleRequest}>
                <div className="form-floating mb-4">
                  <textarea 
                    className="form-control rounded-3 shadow-none" 
                    id="message" 
                    style={{ height: '120px' }} 
                    placeholder="Write your message..."
                    value={requestMessage}
                    onChange={(e) => setRequestMessage(e.target.value)}
                    required
                  ></textarea>
                  <label htmlFor="message">Your Message</label>
                </div>
                <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold" disabled={submitting}>
                  {submitting ? <span className="spinner-border spinner-border-sm me-2" /> : 'Send Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationDetails;
