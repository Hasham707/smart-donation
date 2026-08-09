import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({ 
    name: '', username: '', email: '', password: '', password_confirmation: '', city: '' 
  });
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({...formData, [e.target.id]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(formData.password !== formData.password_confirmation) {
      return toast.error("Passwords do not match!");
    }
    setLoading(true);
    try {
      await register(formData);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      const msgs = err.response?.data?.errors;
      if (msgs) {
        Object.values(msgs).forEach(m => toast.error(m[0]));
      } else {
        toast.error(err.response?.data?.message || 'Registration failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="row g-0">
                <div className="col-lg-5 d-none d-lg-flex align-items-center justify-content-center text-white" style={{ background: 'linear-gradient(135deg, #10b981, #047857)' }}>
                  <div className="p-5 text-center fade-in">
                    <h2 className="fw-bold mb-4">Join Our Community</h2>
                    <p className="lead opacity-75">Start donating your unused items today and help build a sustainable future.</p>
                    <img src="https://illustrations.popsy.co/amber/freelancer.svg" alt="Register" className="img-fluid mt-4" style={{ maxWidth: '250px' }} />
                  </div>
                </div>
                <div className="col-lg-7 p-5">
                  <div className="text-center mb-4">
                    <h3 className="fw-bold text-dark">Create Account</h3>
                    <p className="text-muted">It's quick and easy.</p>
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <div className="form-floating">
                          <input type="text" className="form-control rounded-3" id="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
                          <label htmlFor="name">Full Name</label>
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <div className="form-floating">
                          <input type="text" className="form-control rounded-3" id="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
                          <label htmlFor="username">Username</label>
                        </div>
                      </div>
                    </div>
                    <div className="form-floating mb-3">
                      <input type="email" className="form-control rounded-3" id="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
                      <label htmlFor="email">Email address</label>
                    </div>
                    <div className="form-floating mb-3">
                      <input type="text" className="form-control rounded-3" id="city" placeholder="City" value={formData.city} onChange={handleChange} />
                      <label htmlFor="city">City (Optional)</label>
                    </div>
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <div className="form-floating">
                          <input type="password" className="form-control rounded-3" id="password" placeholder="Password" value={formData.password} onChange={handleChange} required minLength="8" />
                          <label htmlFor="password">Password</label>
                        </div>
                      </div>
                      <div className="col-md-6 mb-4">
                        <div className="form-floating">
                          <input type="password" className="form-control rounded-3" id="password_confirmation" placeholder="Confirm Password" value={formData.password_confirmation} onChange={handleChange} required minLength="8" />
                          <label htmlFor="password_confirmation">Confirm Password</label>
                        </div>
                      </div>
                    </div>
                    
                    <button type="submit" className="btn btn-secondary w-100 py-3 rounded-pill fw-bold mb-4" disabled={loading}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                      Create Account
                    </button>
                    <div className="text-center text-muted">
                      Already have an account? <Link to="/login" className="text-secondary fw-bold text-decoration-none">Sign In</Link>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
