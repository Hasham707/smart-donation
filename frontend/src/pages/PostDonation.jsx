import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-hot-toast';

const PostDonation = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', category_id: '', condition: 'Good',
    location: '', quantity: 1, pickup_option: 'Pickup', expiry_date: ''
  });
  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  useEffect(() => {
    api.get('/categories').then(res => setCategories(res.data)).catch(console.error);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    
    // Create previews
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewImages(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    images.forEach(img => data.append('images[]', img));

    try {
      await api.post('/donations', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Donation posted successfully!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post donation');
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
              <div className="card-header bg-white border-0 pt-5 px-5 pb-0">
                <h3 className="fw-bold mb-1">Post a Donation</h3>
                <p className="text-muted">Fill out the details below to list your item.</p>
              </div>
              <div className="card-body p-5">
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">Title <span className="text-danger">*</span></label>
                    <input type="text" className="form-control rounded-3 py-2" id="title" value={formData.title} onChange={handleChange} required placeholder="e.g., Mathematics Textbook Grade 10" />
                  </div>

                  <div className="row mb-4">
                    <div className="col-md-6 mb-3 mb-md-0">
                      <label className="form-label fw-semibold text-dark">Category <span className="text-danger">*</span></label>
                      <select className="form-select rounded-3 py-2" id="category_id" value={formData.category_id} onChange={handleChange} required>
                        <option value="">Select a category</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark">Condition <span className="text-danger">*</span></label>
                      <select className="form-select rounded-3 py-2" id="condition" value={formData.condition} onChange={handleChange} required>
                        <option value="New">New</option>
                        <option value="Like New">Like New</option>
                        <option value="Good">Good</option>
                        <option value="Fair">Fair</option>
                        <option value="Poor">Poor</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">Description <span className="text-danger">*</span></label>
                    <textarea className="form-control rounded-3 py-2" id="description" rows="4" value={formData.description} onChange={handleChange} required placeholder="Describe the item, its history, and any flaws..."></textarea>
                  </div>

                  <div className="row mb-4">
                    <div className="col-md-4 mb-3 mb-md-0">
                      <label className="form-label fw-semibold text-dark">Quantity</label>
                      <input type="number" min="1" className="form-control rounded-3 py-2" id="quantity" value={formData.quantity} onChange={handleChange} required />
                    </div>
                    <div className="col-md-4 mb-3 mb-md-0">
                      <label className="form-label fw-semibold text-dark">Pickup Option</label>
                      <select className="form-select rounded-3 py-2" id="pickup_option" value={formData.pickup_option} onChange={handleChange} required>
                        <option value="Pickup">Pickup</option>
                        <option value="Meet Up">Meet Up</option>
                        <option value="Shipping">Shipping</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold text-dark">City/Location <span className="text-danger">*</span></label>
                      <input type="text" className="form-control rounded-3 py-2" id="location" value={formData.location} onChange={handleChange} required placeholder="e.g., Lahore" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold text-dark">Upload Images (Optional)</label>
                    <input type="file" className="form-control rounded-3 py-2" multiple accept="image/*" onChange={handleImageChange} />
                    
                    {previewImages.length > 0 && (
                      <div className="d-flex flex-wrap gap-2 mt-3">
                        {previewImages.map((src, index) => (
                          <img key={index} src={src} alt="Preview" className="rounded-3 object-fit-cover shadow-sm" style={{ width: '80px', height: '80px' }} />
                        ))}
                      </div>
                    )}
                  </div>

                  <hr className="my-5 text-muted opacity-25" />

                  <div className="d-flex justify-content-end gap-3">
                    <button type="button" className="btn btn-light rounded-pill px-4 fw-semibold" onClick={() => navigate(-1)}>Cancel</button>
                    <button type="submit" className="btn btn-primary rounded-pill px-5 fw-bold" disabled={loading}>
                      {loading ? <span className="spinner-border spinner-border-sm me-2" /> : 'Post Donation'}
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

export default PostDonation;
