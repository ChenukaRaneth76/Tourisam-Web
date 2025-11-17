import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Packages = () => {
  const { user } = useAuth();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    location: searchParams.get('location') || '',
  });

  useEffect(() => {
    fetchPackages();
  }, [searchParams]);

  const fetchPackages = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const queryParams = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          if (key === 'search') {
            queryParams.append('location', value); // Search by location
          } else {
            queryParams.append(key, value);
          }
        }
      });

      console.log('🔍 Fetching packages with params:', queryParams.toString());
      const response = await axios.get(`http://localhost:5000/api/packages?${queryParams}`);
      console.log('✅ Packages fetched:', response.data);
      setPackages(response.data.packages || []);
      setSuccess('Packages fetched successfully!');
    } catch (error) {
      console.error('❌ Error fetching packages:', error);
      setError('Error fetching packages. Please try again.');
      // Mock data for development
      setPackages([
        {
          id: 1,
          title: 'Tropical Paradise Getaway',
          description: 'Experience the ultimate beach vacation in the Maldives with crystal clear waters and luxury resorts.',
          location: 'Maldives',
          price: 2999,
          duration: '7 days',
          category: 'beach',
          images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'],
          available_dates: ['2024-12-01', '2024-12-15', '2025-01-01']
        },
        {
          id: 2,
          title: 'Mountain Adventure Trek',
          description: 'Challenge yourself with an epic trek through the Himalayas and witness breathtaking mountain views.',
          location: 'Nepal',
          price: 1899,
          duration: '10 days',
          category: 'adventure',
          images: ['https://images.unsplash.com/photo-1464822759844-d150baec3e5d?w=400'],
          available_dates: ['2024-11-20', '2024-12-05', '2025-01-10']
        },
        {
          id: 3,
          title: 'Cultural Heritage Tour',
          description: 'Immerse yourself in Japanese culture, visit ancient temples, and experience traditional ceremonies.',
          location: 'Japan',
          price: 3499,
          duration: '12 days',
          category: 'cultural',
          images: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400'],
          available_dates: ['2024-11-25', '2024-12-10', '2025-01-05']
        },
        {
          id: 4,
          title: 'Safari Wildlife Experience',
          description: 'Witness the Big Five in their natural habitat on an unforgettable African safari adventure.',
          location: 'Kenya',
          price: 2799,
          duration: '8 days',
          category: 'wildlife',
          images: ['https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400'],
          available_dates: ['2024-12-01', '2024-12-20', '2025-01-15']
        },
        {
          id: 5,
          title: 'European City Explorer',
          description: 'Discover the charm of European capitals with guided tours of historic landmarks and local cuisine.',
          location: 'Europe',
          price: 2299,
          duration: '14 days',
          category: 'cultural',
          images: ['https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400'],
          available_dates: ['2024-11-30', '2024-12-15', '2025-01-08']
        },
        {
          id: 6,
          title: 'Tropical Island Hopping',
          description: 'Explore multiple tropical islands in Thailand with snorkeling, diving, and beach relaxation.',
          location: 'Thailand',
          price: 1999,
          duration: '9 days',
          category: 'beach',
          images: ['https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400'],
          available_dates: ['2024-12-05', '2024-12-18', '2025-01-12']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const newSearchParams = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) newSearchParams.append(k, v);
    });
    setSearchParams(newSearchParams);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      location: '',
    });
    setSearchParams({});
  };

  const handleDeletePackage = async (packageId) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await axios.delete(`http://localhost:5000/api/packages/${packageId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setSuccess('Package deleted successfully!');
        fetchPackages();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete package');
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  const categories = ['adventure', 'beach', 'cultural', 'wildlife', 'city', 'nature'];

  return (
    <div className="packages-page">
      <div className="container">
        {/* Header */}
        <div className="page-header">
          <h1>Travel Packages</h1>
          <p>Discover amazing destinations and create unforgettable memories</p>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="filters-grid">
            <div className="filter-group">
              <input
                type="text"
                placeholder="Search packages..."
                className="form-input"
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <select
                className="form-input"
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <input
                type="text"
                placeholder="Location"
                className="form-input"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <input
                type="number"
                placeholder="Min Price"
                className="form-input"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <input
                type="number"
                placeholder="Max Price"
                className="form-input"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </div>

            <div className="filter-group">
              <button onClick={clearFilters} className="btn btn-secondary">
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="results-section">
          <div className="results-header">
            <h2>
              {loading ? 'Loading...' : `${packages.length} packages found`}
            </h2>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading"></div>
              <p>Loading packages...</p>
            </div>
          ) : packages.length === 0 ? (
            <div className="no-results">
              <h3>No packages found</h3>
              <p>Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="packages-grid">
              {packages.map((pkg) => (
                <div key={pkg.id} className="package-card">
                  <div className="package-image">
                    <img 
                      src={(Array.isArray(pkg.images) ? pkg.images[0] : pkg.images) || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400'} 
                      alt={pkg.title} 
                    />
                    <div className="package-category">{pkg.category}</div>
                  </div>
                  <div className="package-content">
                    <h3>{pkg.title}</h3>
                    <p className="package-description">{pkg.description}</p>
                    <div className="package-details">
                      <span className="package-location">📍 {pkg.location}</span>
                      <span className="package-duration">⏱️ {pkg.duration}</span>
                    </div>
                    <div className="package-footer">
                      <span className="package-price">${pkg.price}</span>
                      <div className="package-actions">
                        <Link to={`/packages/${pkg.id}`} className="btn btn-primary">
                          View Details
                        </Link>
                        {user && user.id === pkg.user_id && (
                          <>
                            <Link to={`/packages/${pkg.id}/edit`} className="btn btn-secondary btn-sm">
                              Edit
                            </Link>
                            <button 
                              onClick={() => handleDeletePackage(pkg.id)}
                              className="btn btn-danger btn-sm"
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .packages-page {
          padding: 40px 0;
        }

        .page-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .page-header h1 {
          font-size: 48px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .page-header p {
          font-size: 18px;
          color: #6b7280;
        }

        .filters-section {
          background: white;
          padding: 32px;
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          margin-bottom: 48px;
        }

        .filters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .results-section {
          margin-bottom: 48px;
        }

        .results-header {
          margin-bottom: 32px;
        }

        .results-header h2 {
          font-size: 24px;
          font-weight: 600;
          color: #1f2937;
        }

        .loading-container {
          text-align: center;
          padding: 64px 0;
        }

        .loading-container p {
          margin-top: 16px;
          color: #6b7280;
        }

        .no-results {
          text-align: center;
          padding: 64px 0;
        }

        .no-results h3 {
          font-size: 24px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 8px;
        }

        .no-results p {
          color: #6b7280;
          margin-bottom: 24px;
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 32px;
        }

        .package-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .package-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .package-image {
          position: relative;
          height: 240px;
        }

        .package-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .package-category {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(102, 126, 234, 0.9);
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .package-content {
          padding: 24px;
        }

        .package-content h3 {
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 12px;
          color: #1f2937;
        }

        .package-description {
          color: #6b7280;
          margin-bottom: 16px;
          font-size: 14px;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .package-details {
          display: flex;
          gap: 16px;
          margin-bottom: 16px;
        }

        .package-location,
        .package-duration {
          color: #6b7280;
          font-size: 14px;
        }

        .package-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .package-price {
          font-size: 24px;
          font-weight: bold;
          color: #667eea;
        }

        .package-actions {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          align-items: center;
        }

        .btn {
          padding: 10px 16px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-primary {
          background: #667eea;
          color: white;
        }

        .btn-primary:hover {
          background: #5568d3;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
          background: #e5e7eb;
          color: #374151;
        }

        .btn-secondary:hover {
          background: #d1d5db;
        }

        .btn-danger {
          background: #dc2626;
          color: white;
        }

        .btn-danger:hover {
          background: #b91c1c;
        }

        .btn-sm {
          padding: 6px 12px;
          font-size: 12px;
        }

        @media (max-width: 768px) {
          .page-header h1 {
            font-size: 36px;
          }

          .filters-grid {
            grid-template-columns: 1fr;
          }

          .packages-grid {
            grid-template-columns: 1fr;
          }

          .filters-section {
            padding: 24px 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Packages;