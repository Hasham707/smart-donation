import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(formData);
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed. Please check your credentials.');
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
                <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center text-white" style={{ background: 'linear-gradient(135deg, #2563eb, #1e40af)' }}>
                  <div className="p-5 text-center fade-in">
                    <h2 className="fw-bold mb-4">Welcome Back!</h2>
                    <p className="lead opacity-75">Connect with your community and continue making a difference.</p>
                    <img src="https://illustrations.popsy.co/amber/student-going-to-school.svg" alt="Login" className="img-fluid mt-4" style={{ maxWidth: '300px' }} />
                  </div>
                </div>
                <div className="col-lg-6 p-5">
                  <div className="text-center mb-5">
                    <h3 className="fw-bold text-dark">Sign In</h3>
                    <p className="text-muted">Access your Smart Donation account</p>
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="form-floating mb-4">
                      <input 
                        type="email" 
                        className="form-control rounded-3" 
                        id="email" 
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required 
                      />
                      <label htmlFor="email">Email address</label>
                    </div>
                    <div className="form-floating mb-4">
                      <input 
                        type="password" 
                        className="form-control rounded-3" 
                        id="password" 
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required 
                      />
                      <label htmlFor="password">Password</label>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" id="remember" />
                        <label className="form-check-label text-muted" htmlFor="remember">Remember me</label>
                      </div>
                      <a href="#" className="text-primary text-decoration-none small">Forgot password?</a>
                    </div>
                    <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold mb-4" disabled={loading}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                      Sign In
                    </button>
                    <div className="text-center text-muted">
                      Don't have an account? <Link to="/register" className="text-primary fw-bold text-decoration-none">Create one</Link>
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

export default Login;
