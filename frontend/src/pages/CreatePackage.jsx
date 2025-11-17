import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const CreatePackage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    price: '',
    duration: '',
    category: 'adventure',
    max_people: '10',
    difficulty: 'easy',
    images: [],
    available_dates: []
  });

  const [newDate, setNewDate] = useState('');
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreview, setImagePreview] = useState([]);

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    // Create preview URLs for immediate UI feedback
    const previews = files.map(file => URL.createObjectURL(file));
    setImagePreview(prev => [...prev, ...previews]);
    setImageFiles(prev => [...prev, ...files]);

    // Convert files to base64 data URLs so they persist after saving
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result; // data:image/...;base64,...
        setFormData(prev => ({
          ...prev,
          images: [...prev.images, base64]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    // Revoke the preview URL to free memory
    if (imagePreview[index]) {
      URL.revokeObjectURL(imagePreview[index]);
    }
    
    setImagePreview(prev => prev.filter((_, i) => i !== index));
    setImageFiles(prev => prev.filter((_, i) => i !== index));
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const addDate = () => {
    if (newDate) {
      setFormData(prev => ({
        ...prev,
        available_dates: [...prev.available_dates, newDate]
      }));
      setNewDate('');
    }
  };

  const removeDate = (index) => {
    setFormData(prev => ({
      ...prev,
      available_dates: prev.available_dates.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('http://localhost:5000/api/packages', formData);
      console.log('✅ Package created:', response.data);
      setSuccess('Package created successfully!');
      setTimeout(() => {
        navigate('/packages');
      }, 2000);
    } catch (error) {
      console.error('❌ Create package error:', error);
      setError(error.response?.data?.message || 'Failed to create package');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['adventure', 'beach', 'cultural', 'mountain', 'city', 'wildlife', 'luxury'];

  return (
    <div className="create-package">
      <div className="container">
        <h1>Create New Package</h1>
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="package-form">
          <div className="form-group">
            <label className="form-label">Package Title *</label>
            <input
              type="text"
              className="form-input"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea
              className="form-input form-textarea"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input
                type="text"
                className="form-input"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select
                className="form-input"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                required
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price (USD) *</label>
              <input
                type="number"
                className="form-input"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Duration *</label>
              <input
                type="text"
                className="form-input"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                required
                placeholder="e.g., 5 days 4 nights"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label className="form-label">Package Images *</label>
            <div className="image-upload-container">
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="image-input"
              />
              <label htmlFor="images" className="image-upload-label">
                <div className="upload-icon">📷</div>
                <div>Click to upload images</div>
                <div className="upload-hint">Choose multiple images for your package</div>
              </label>
            </div>
            
            {imagePreview.length > 0 && (
              <div className="image-preview-grid">
                {imagePreview.map((preview, index) => (
                  <div key={index} className="image-preview-item">
                    <img src={preview} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image-btn"
                      onClick={() => removeImage(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Available Dates */}
          <div className="form-group">
            <label className="form-label">Available Dates</label>
            <div className="date-input-row">
              <input
                type="date"
                className="form-input"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={addDate}
                disabled={!newDate}
              >
                Add Date
              </button>
            </div>
            
            {formData.available_dates.length > 0 && (
              <div className="dates-list">
                {formData.available_dates.map((date, index) => (
                  <div key={index} className="date-tag">
                    {new Date(date).toLocaleDateString()}
                    <button
                      type="button"
                      className="remove-date-btn"
                      onClick={() => removeDate(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/packages')} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Package'}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .create-package { padding: 120px 0 40px; background: #f8fafc; min-height: 100vh; }
        .create-package h1 { font-size: 36px; margin-bottom: 32px; text-align: center; color: #1f2937; font-weight: 700; }
        .error-message { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 12px 16px; border-radius: 8px; margin-bottom: 24px; font-size: 14px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .success-message { background: #f0fdf4; border: 1px solid #bbf7d0; color: #16a34a; padding: 12px 16px; border-radius: 8px; margin-bottom: 24px; font-size: 14px; max-width: 600px; margin-left: auto; margin-right: auto; }
        .package-form { max-width: 600px; margin: 0 auto; background: white; padding: 32px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
        .form-group { margin-bottom: 24px; }
        .form-label { display: block; font-weight: 600; color: #374151; margin-bottom: 8px; font-size: 14px; }
        .form-input, .form-textarea { width: 100%; padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px; transition: all 0.3s ease; font-family: inherit; box-sizing: border-box; }
        .form-input:focus, .form-textarea:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); }
        .form-textarea { resize: vertical; min-height: 100px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .image-upload-container { position: relative; }
        .image-input { position: absolute; opacity: 0; width: 100%; height: 100%; cursor: pointer; top: 0; left: 0; }
        .image-upload-label { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 40px 20px; border: 2px dashed #d1d5db; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; background: #f9fafb; }
        .image-upload-label:hover { border-color: #667eea; background: #f0f4ff; }
        .upload-icon { font-size: 32px; margin-bottom: 8px; }
        .upload-hint { font-size: 12px; color: #6b7280; margin-top: 4px; }
        .image-preview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px; margin-top: 16px; }
        .image-preview-item { position: relative; aspect-ratio: 1; border-radius: 8px; overflow: hidden; border: 1px solid #e5e7eb; }
        .image-preview-item img { width: 100%; height: 100%; object-fit: cover; }
        .remove-image-btn { position: absolute; top: 4px; right: 4px; background: rgba(220, 38, 38, 0.9); color: white; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; transition: all 0.2s ease; }
        .remove-image-btn:hover { background: rgba(220, 38, 38, 1); }
        .date-input-row { display: flex; gap: 12px; align-items: center; }
        .btn-sm { padding: 8px 16px; font-size: 14px; white-space: nowrap; }
        .dates-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
        .date-tag { display: flex; align-items: center; gap: 8px; background: #f3f4f6; padding: 6px 12px; border-radius: 20px; font-size: 14px; color: #374151; }
        .remove-date-btn { background: none; border: none; color: #6b7280; cursor: pointer; font-size: 16px; padding: 0; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: all 0.2s ease; }
        .remove-date-btn:hover { background: #e5e7eb; color: #dc2626; }
        .form-actions { display: flex; gap: 16px; justify-content: flex-end; margin-top: 32px; padding-top: 24px; border-top: 1px solid #f3f4f6; }
        @media (max-width: 768px) { .create-package { padding: 100px 16px 40px; } .package-form { padding: 24px 16px; } .form-row { grid-template-columns: 1fr; } .date-input-row { flex-direction: column; align-items: stretch; } .form-actions { flex-direction: column; } }
      `}</style>
    </div>
  );
};

export default CreatePackage;