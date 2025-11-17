import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    fetchPackage();
  }, [id]);

  const fetchPackage = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/packages/${id}`);
      setPackageData(response.data.package);
    } catch (error) {
      console.error('Error fetching package:', error);
      // Mock data for development
      const mockPackage = {
        id: parseInt(id),
        title: 'Tropical Paradise Getaway',
        description: 'Experience the ultimate beach vacation in the Maldives with crystal clear waters, luxury resorts, and pristine white sand beaches. This package includes accommodation at a 5-star resort, daily breakfast, airport transfers, and guided snorkeling tours.',
        location: 'Maldives',
        price: 2999,
        duration: '7 days',
        category: 'beach',
        images: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
          'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800'
        ],
        available_dates: ['2024-12-01', '2024-12-15', '2025-01-01'],
        included: [
          '7 nights accommodation at luxury resort',
          'Daily breakfast and dinner',
          'Airport transfers',
          'Guided snorkeling tours',
          'Spa treatment session',
          'Sunset cruise'
        ],
        itinerary: [
          { day: 1, title: 'Arrival & Check-in', description: 'Arrive at Malé Airport, transfer to resort, welcome dinner' },
          { day: 2, title: 'Beach & Relaxation', description: 'Free day to enjoy beach activities and resort facilities' },
          { day: 3, title: 'Snorkeling Adventure', description: 'Guided snorkeling tour to coral reefs' },
          { day: 4, title: 'Spa & Wellness', description: 'Spa treatment and wellness activities' },
          { day: 5, title: 'Island Hopping', description: 'Visit nearby islands and local communities' },
          { day: 6, title: 'Sunset Cruise', description: 'Romantic sunset cruise with dinner' },
          { day: 7, title: 'Departure', description: 'Check-out and transfer to airport' }
        ],
        user: {
          id: 1,
          name: 'Travel Expert',
          email: 'expert@tourismhub.com'
        }
      };
      setPackageData(mockPackage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this package?')) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/packages/${id}`);
      navigate('/packages');
    } catch (error) {
      setError('Failed to delete package');
    }
  };

  const canEditDelete = isAuthenticated && user && packageData && user.id === packageData.user.id;

  if (loading) {
    return (
      <div className="loading-page">
        <div className="container">
          <div className="loading-container">
            <div className="loading"></div>
            <p>Loading package details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="error-page">
        <div className="container">
          <div className="error-container">
            <h1>Package Not Found</h1>
            <p>The package you're looking for doesn't exist.</p>
            <Link to="/packages" className="btn btn-primary">
              Back to Packages
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="package-detail">
      <div className="container">
        {/* Header */}
        <div className="package-header">
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/packages">Packages</Link> / {packageData.title}
          </div>
          
          <div className="package-title-section">
            <div>
              <h1>{packageData.title}</h1>
              <div className="package-meta">
                <span className="location">📍 {packageData.location}</span>
                <span className="duration">⏱️ {packageData.duration}</span>
                <span className="category">{packageData.category}</span>
              </div>
            </div>
            
            <div className="package-actions">
              <div className="price">${packageData.price}</div>
              {canEditDelete && (
                <div className="owner-actions">
                  <Link to={`/packages/${id}/edit`} className="btn btn-secondary">
                    Edit Package
                  </Link>
                  <button onClick={handleDelete} className="btn btn-danger">
                    Delete Package
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="package-images">
          <div className="main-image">
            <img 
              src={packageData.images[selectedImageIndex]} 
              alt={packageData.title}
            />
          </div>
          {packageData.images.length > 1 && (
            <div className="image-thumbnails">
              {packageData.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${packageData.title} ${index + 1}`}
                  className={selectedImageIndex === index ? 'active' : ''}
                  onClick={() => setSelectedImageIndex(index)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="package-content">
          <div className="main-content">
            {/* Description */}
            <section className="content-section">
              <h2>About This Package</h2>
              <p>{packageData.description}</p>
            </section>

            {/* What's Included */}
            <section className="content-section">
              <h2>What's Included</h2>
              <ul className="included-list">
                {packageData.included?.map((item, index) => (
                  <li key={index}>✅ {item}</li>
                ))}
              </ul>
            </section>

            {/* Itinerary */}
            <section className="content-section">
              <h2>Itinerary</h2>
              <div className="itinerary">
                {packageData.itinerary?.map((day, index) => (
                  <div key={index} className="itinerary-day">
                    <div className="day-number">Day {day.day}</div>
                    <div className="day-content">
                      <h3>{day.title}</h3>
                      <p>{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="sidebar">
            <div className="booking-card">
              <h3>Book This Package</h3>
              <div className="price-display">
                <span className="price">${packageData.price}</span>
                <span className="per-person">per person</span>
              </div>
              
              <div className="available-dates">
                <h4>Available Dates</h4>
                <div className="dates-list">
                  {packageData.available_dates?.map((date, index) => (
                    <div key={index} className="date-item">
                      {new Date(date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {isAuthenticated ? (
                <button className="btn btn-primary w-full">
                  Book Now
                </button>
              ) : (
                <div>
                  <Link to="/login" className="btn btn-primary w-full">
                    Login to Book
                  </Link>
                  <p className="login-note">
                    <Link to="/register">Create an account</Link> to book this package
                  </p>
                </div>
              )}
            </div>

            <div className="contact-card">
              <h3>Need Help?</h3>
              <p>Contact our travel experts for personalized assistance.</p>
              <div className="contact-info">
                <p>📧 info@tourismhub.com</p>
                <p>📞 +1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .package-detail {
          padding: 40px 0;
        }

        .breadcrumb {
          margin-bottom: 24px;
          color: #6b7280;
        }

        .breadcrumb a {
          color: #667eea;
          text-decoration: none;
        }

        .breadcrumb a:hover {
          text-decoration: underline;
        }

        .package-title-section {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 32px;
        }

        .package-title-section h1 {
          font-size: 36px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .package-meta {
          display: flex;
          gap: 24px;
          color: #6b7280;
        }

        .package-actions {
          text-align: right;
        }

        .price {
          font-size: 32px;
          font-weight: bold;
          color: #667eea;
          margin-bottom: 16px;
        }

        .owner-actions {
          display: flex;
          gap: 12px;
        }

        .package-images {
          margin-bottom: 48px;
        }

        .main-image {
          margin-bottom: 16px;
        }

        .main-image img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 12px;
        }

        .image-thumbnails {
          display: flex;
          gap: 12px;
          overflow-x: auto;
        }

        .image-thumbnails img {
          width: 100px;
          height: 80px;
          object-fit: cover;
          border-radius: 8px;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.3s ease;
        }

        .image-thumbnails img.active,
        .image-thumbnails img:hover {
          opacity: 1;
        }

        .package-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 48px;
        }

        .content-section {
          margin-bottom: 48px;
        }

        .content-section h2 {
          font-size: 24px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .content-section p {
          color: #6b7280;
          line-height: 1.6;
        }

        .included-list {
          list-style: none;
          padding: 0;
        }

        .included-list li {
          padding: 8px 0;
          color: #374151;
        }

        .itinerary {
          space-y: 24px;
        }

        .itinerary-day {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
        }

        .day-number {
          background: #667eea;
          color: white;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          flex-shrink: 0;
        }

        .day-content h3 {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 8px;
        }

        .day-content p {
          color: #6b7280;
        }

        .sidebar {
          space-y: 24px;
        }

        .booking-card,
        .contact-card {
          background: white;
          padding: 24px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          margin-bottom: 24px;
        }

        .booking-card h3,
        .contact-card h3 {
          font-size: 20px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .price-display {
          text-align: center;
          margin-bottom: 24px;
        }

        .price-display .price {
          font-size: 28px;
          font-weight: bold;
          color: #667eea;
          display: block;
        }

        .price-display .per-person {
          color: #6b7280;
          font-size: 14px;
        }

        .available-dates h4 {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .date-item {
          padding: 8px 12px;
          background: #f8fafc;
          border-radius: 6px;
          margin-bottom: 8px;
          font-size: 14px;
          color: #374151;
        }

        .login-note {
          text-align: center;
          margin-top: 12px;
          font-size: 14px;
          color: #6b7280;
        }

        .login-note a {
          color: #667eea;
          text-decoration: none;
        }

        .contact-info p {
          margin-bottom: 8px;
          color: #6b7280;
        }

        .loading-page,
        .error-page {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .loading-container,
        .error-container {
          text-align: center;
        }

        .error-container h1 {
          font-size: 32px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .error-container p {
          color: #6b7280;
          margin-bottom: 24px;
        }

        @media (max-width: 768px) {
          .package-title-section {
            flex-direction: column;
            gap: 24px;
          }

          .package-meta {
            flex-direction: column;
            gap: 8px;
          }

          .package-actions {
            text-align: left;
          }

          .owner-actions {
            flex-direction: column;
          }

          .package-content {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .main-image img {
            height: 250px;
          }
        }
      `}</style>
    </div>
  );
};

export default PackageDetail;