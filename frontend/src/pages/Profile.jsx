import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    city: user?.city || '',
    address: user?.address || '',
    bio: user?.bio || '',
  });
  const [picture, setPicture] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => data.append(key, formData[key]));
      if (picture) data.append('profile_picture', picture);
      
      const res = await api.post('/profile/update', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setUser(res.data.user);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden fade-in">
              <div className="card-header bg-white border-0 pt-5 px-5 pb-0 text-center">
                <div className="position-relative d-inline-block mb-3">
                  <img 
                    src={picture ? URL.createObjectURL(picture) : (user?.profile_picture ? `http://localhost:8000/storage/${user.profile_picture}` : `https://ui-avatars.com/api/?name=${user?.name}&background=random&size=128`)} 
                    alt="Profile" 
                    className="rounded-circle border border-4 border-white shadow-sm object-fit-cover" 
                    style={{ width: '120px', height: '120px' }} 
                  />
                  <label htmlFor="profile_picture" className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 cursor-pointer shadow-sm hover-scale" style={{ cursor: 'pointer' }}>
                    <i className="bi bi-camera"></i>
                  </label>
                  <input type="file" id="profile_picture" className="d-none" accept="image/*" onChange={(e) => setPicture(e.target.files[0])} />
                </div>
                <h3 className="fw-bold">{user?.name}</h3>
                <p className="text-muted mb-0">@{user?.username}</p>
              </div>
              <div className="card-body p-5">
                <form onSubmit={handleUpdate}>
                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-semibold text-dark">Full Name</label>
                      <input type="text" className="form-control rounded-3 py-2" id="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Email Address</label>
                      <input type="email" className="form-control rounded-3 py-2 bg-light" value={user?.email || ''} readOnly disabled />
                      <small className="text-muted">Email cannot be changed.</small>
                    </div>
                  </div>

                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-semibold text-dark">Phone Number</label>
                      <input type="text" className="form-control rounded-3 py-2" id="phone" value={formData.phone} onChange={handleChange} placeholder="+92 300 0000000" />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">City</label>
                      <input type="text" className="form-control rounded-3 py-2" id="city" value={formData.city} onChange={handleChange} placeholder="e.g., Karachi" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">Address</label>
                    <input type="text" className="form-control rounded-3 py-2" id="address" value={formData.address} onChange={handleChange} placeholder="Street address..." />
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">Bio</label>
                    <textarea className="form-control rounded-3 py-2" id="bio" rows="4" value={formData.bio} onChange={handleChange} placeholder="Tell the community about yourself..."></textarea>
                  </div>

                  <hr className="my-5 text-muted opacity-25" />

                  <div className="d-flex justify-content-end">
                    <button type="submit" className="btn btn-primary rounded-pill px-5 py-2 fw-bold" disabled={loading}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2" /> : 'Save Changes'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
