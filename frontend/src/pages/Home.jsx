import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [featuredPackages, setFeaturedPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchData, setSearchData] = useState({
    destination: '',
    type: 'Adventure',
    duration: '7 days'
  });

  useEffect(() => {
    const fetchFeaturedPackages = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/packages?limit=6');
        setFeaturedPackages(response.data.packages || []);
      } catch (error) {
        console.error('Error fetching packages:', error);
        // Set some mock data for now
        setFeaturedPackages([
          {
            id: 1,
            title: 'Tropical Paradise Getaway',
            location: 'Maldives',
            price: 2999,
            duration: '7 days',
            category: 'beach',
            images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400']
          },
          {
            id: 2,
            title: 'Mountain Adventure Trek',
            location: 'Nepal',
            price: 1899,
            duration: '10 days',
            category: 'adventure',
            images: ['https://images.unsplash.com/photo-1464822759844-d150baec3e5d?w=400']
          },
          {
            id: 3,
            title: 'Cultural Heritage Tour',
            location: 'Japan',
            price: 3499,
            duration: '12 days',
            category: 'cultural',
            images: ['https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400']
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedPackages();
  }, []);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Navigate to packages page with search params
    window.location.href = `/packages?destination=${searchData.destination}&type=${searchData.type}&duration=${searchData.duration}`;
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
          <img 
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop" 
            alt="Natural Wonder" 
            className="hero-bg-image"
          />
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-subtitle">Get unforgettable pleasure with us</p>
            <h1 className="hero-title">
              Pearl of the<br />
              Indian Ocean
            </h1>
            <div className="hero-buttons">
              <button className="btn btn-primary hero-btn">
                Explore Tours →
              </button>
              <button className="btn btn-secondary hero-btn">
                Our Services →
              </button>
            </div>
          </div>
          
          <div className="search-form-container">
            <form className="search-form" onSubmit={handleSearch}>
              <div className="search-field">
                <label>Destination</label>
                <div className="input-wrapper">
                  <span className="input-icon">📍</span>
                  <input
                    type="text"
                    name="destination"
                    placeholder="Search Location"
                    value={searchData.destination}
                    onChange={handleSearchChange}
                  />
                </div>
              </div>
              
              <div className="search-field">
                <label>Type</label>
                <div className="input-wrapper">
                  <select
                    name="type"
                    value={searchData.type}
                    onChange={handleSearchChange}
                  >
                    <option value="Adventure">Adventure</option>
                    <option value="Beach">Beach</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Mountain">Mountain</option>
                    <option value="City">City</option>
                  </select>
                </div>
              </div>
              
              <div className="search-field">
                <label>Duration</label>
                <div className="input-wrapper">
                  <select
                    name="duration"
                    value={searchData.duration}
                    onChange={handleSearchChange}
                  >
                    <option value="3 days">3 days</option>
                    <option value="5 days">5 days</option>
                    <option value="7 days">7 days</option>
                    <option value="10 days">10 days</option>
                    <option value="14 days">14 days</option>
                  </select>
                </div>
              </div>
              
              <button type="submit" className="search-btn">
                🔍 Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Travel Packages</p>
            </div>
            <div className="stat-item">
              <h3>50+</h3>
              <p>Destinations</p>
            </div>
            <div className="stat-item">
              <h3>10K+</h3>
              <p>Happy Travelers</p>
            </div>
            <div className="stat-item">
              <h3>4.9★</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="featured-packages">
        <div className="container">
          <div className="section-header">
            <p className="section-subtitle">Best Place For You</p>
            <h2 className="section-title">Most Popular Tour</h2>
            <p className="section-description">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod<br />
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          
          {loading ? (
            <div className="text-center">
              <div className="loading"></div>
              <p>Loading packages...</p>
            </div>
          ) : (
            <div className="packages-grid">
              {featuredPackages.map((pkg, index) => (
                <div key={pkg.id} className="package-card">
                  <div className="package-image">
                    <img 
                      src={(Array.isArray(pkg.images) ? pkg.images[0] : pkg.images) || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400'} 
                      alt={pkg.title} 
                    />
                    {index === 2 && (
                      <div className="drag-indicator">
                        <span>← DRAG →</span>
                      </div>
                    )}
                  </div>
                  <div className="package-content">
                    <h3 className="package-title">{pkg.title}</h3>
                    <div className="package-rating">
                      <div className="stars">
                        {'★'.repeat(5)}
                      </div>
                      <span className="rating-text">(4.8 Rating)</span>
                    </div>
                    <div className="package-footer">
                      <div className="price-section">
                        <span className="package-price">${pkg.price}.00</span>
                        <span className="price-per">/Person</span>
                      </div>
                      <div className="package-meta">
                        <span className="duration">⏰ {pkg.duration}</span>
                        <Link to={`/packages/${pkg.id}`} className="book-btn">
                          Book Now →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Add a 4th card for Switzerland */}
              <div className="package-card">
                <div className="package-image">
                  <img 
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400" 
                    alt="Switzerland Tour Package" 
                  />
                </div>
                <div className="package-content">
                  <h3 className="package-title">Switzerland</h3>
                  <div className="package-rating">
                    <div className="stars">
                      {'★'.repeat(5)}
                    </div>
                    <span className="rating-text">(4.9 Rating)</span>
                  </div>
                  <div className="package-footer">
                    <div className="price-section">
                      <span className="package-price">$980.00</span>
                      <span className="price-per">/Person</span>
                    </div>
                    <div className="package-meta">
                      <span className="duration">⏰ 7 Days</span>
                      <Link to="/packages/4" className="book-btn">
                        Book Now →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <div className="why-choose-content">
            <div className="why-choose-image">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop" 
                alt="Desert Adventure" 
              />
            </div>
            <div className="why-choose-text">
              <h2>Why Choose Us</h2>
              <p className="why-choose-description">
                Here, our quality and service go hand-in-hand.<br />
                We do our utmost to ensure that these two<br />
                hallmarks are met at every step of your<br />
                journey. To help achieve the core values, we<br />
                closely monitor client satisfaction and are<br />
                consistently seeking new ways to exceed our<br />
                clients' expectations.
              </p>
              
              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    👍
                  </div>
                  <div className="feature-content">
                    <h4>Good Quality Services</h4>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">
                    ⚙️
                  </div>
                  <div className="feature-content">
                    <h4>24-Hours Support</h4>
                  </div>
                </div>
                
                <div className="feature-item">
                  <div className="feature-icon">
                    ⏰
                  </div>
                  <div className="feature-content">
                    <h4>Save Time and Effort</h4>
                  </div>
                </div>
              </div>
              
              <button className="learn-more-btn">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Adventure Section */}
      <section className="adventure-section">
        <div className="container">
          <div className="adventure-content">
            <div className="adventure-text">
              <h2>Fill Your Life With Adventures</h2>
              <p className="adventure-description">
                Adventure is a mental encouragement. It involves adventurous tasks<br />
                that are willfully chosen by an individual. Every person needs some<br />
                break from the busy life
              </p>
              
              <div className="stats-card">
                <div className="stat-item">
                  <h3>2.4k</h3>
                  <p>Followers</p>
                </div>
                <div className="stat-item">
                  <h3>1,452</h3>
                  <p>Photos</p>
                </div>
                <div className="stat-item">
                  <h3>15.4k</h3>
                  <p>Followers</p>
                </div>
              </div>
              
              <p className="adventure-quote">
                Soak it in. Savor the moment. Take a deep breath of that<br />
                crisp mountain air. You can smell the pine trees, taste the<br />
                cold...taste the salt on your tongue...squint your eyes as you<br />
                take in the beautiful scenery
              </p>
            </div>
            
            <div className="adventure-image">
              <img 
                src="src/assets/Idalgashinna.jpg" 
                alt="Mountain Adventure" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Journey?</h2>
            <p>Join thousands of travelers who have discovered amazing destinations through our platform.</p>
            <Link to="/register" className="btn btn-primary">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .hero {
          position: relative;
          height: 100vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .hero-bg-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.4);
          z-index: 2;
        }

        .hero-content {
          position: relative;
          z-index: 3;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 60px;
        }

        .hero-text {
          color: white;
        }

        .hero-subtitle {
          font-size: 18px;
          font-style: italic;
          margin-bottom: 16px;
          opacity: 0.9;
        }

        .hero-title {
          font-size: 64px;
          font-weight: bold;
          line-height: 1.1;
          margin-bottom: 32px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
        }

        .hero-btn {
          padding: 14px 28px;
          border-radius: 25px;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: #2dd4bf;
          color: white;
          border: none;
        }

        .btn-primary:hover {
          background: #14b8a6;
          transform: translateY(-2px);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .btn-secondary:hover {
          background: white;
          color: #1f2937;
        }

        .search-form-container {
          width: 100%;
          max-width: 800px;
        }

        .search-form {
          background: white;
          border-radius: 15px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          display: grid;
          grid-template-columns: 1fr 1fr 1fr auto;
          gap: 20px;
          align-items: end;
        }

        .search-field {
          display: flex;
          flex-direction: column;
        }

        .search-field label {
          font-weight: 600;
          color: #374151;
          margin-bottom: 8px;
          font-size: 14px;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 12px;
          z-index: 1;
          font-size: 16px;
        }

        .search-field input,
        .search-field select {
          width: 100%;
          padding: 12px 16px;
          padding-left: 40px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          font-size: 14px;
          background: white;
          transition: border-color 0.3s ease;
        }

        .search-field select {
          padding-left: 16px;
          cursor: pointer;
        }

        .search-field input:focus,
        .search-field select:focus {
          outline: none;
          border-color: #2dd4bf;
          box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.1);
        }

        .search-btn {
          background: #2dd4bf;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          height: fit-content;
        }

        .search-btn:hover {
          background: #14b8a6;
          transform: translateY(-2px);
        }

        .stats {
          background: #667eea;
          color: white;
          padding: 64px 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 32px;
          text-align: center;
        }

        .stat-item h3 {
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .stat-item p {
          font-size: 18px;
          opacity: 0.9;
        }

        .featured-packages {
          padding: 80px 0;
          background: #f8fafc;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-subtitle {
          color: #2dd4bf;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 12px;
          font-style: italic;
        }

        .section-title {
          font-size: 42px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 16px;
        }

        .section-description {
          color: #6b7280;
          font-size: 16px;
          line-height: 1.6;
          max-width: 600px;
          margin: 0 auto;
        }

        .packages-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .package-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .package-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
        }

        .package-image {
          position: relative;
          height: 220px;
          overflow: hidden;
        }

        .package-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .package-card:hover .package-image img {
          transform: scale(1.05);
        }

        .package-content {
          padding: 20px;
        }

        .package-title {
          font-size: 18px;
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 12px;
        }

        .package-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 16px;
        }

        .stars {
          color: #fbbf24;
          font-size: 14px;
        }

        .rating-text {
          color: #6b7280;
          font-size: 12px;
        }

        .package-footer {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }

        .price-section {
          display: flex;
          align-items: baseline;
          gap: 4px;
        }

        .package-price {
          font-size: 20px;
          font-weight: bold;
          color: #1f2937;
        }

        .price-per {
          font-size: 12px;
          color: #6b7280;
        }

        .package-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 8px;
        }

        .duration {
          font-size: 12px;
          color: #6b7280;
        }

        .book-btn {
          background: #2dd4bf;
          color: white;
          padding: 8px 16px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .book-btn:hover {
          background: #14b8a6;
          transform: translateY(-1px);
        }

        .why-choose-us {
          padding: 80px 0;
          background: white;
        }

        .why-choose-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .why-choose-image img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 12px;
        }

        .why-choose-text h2 {
          font-size: 48px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .why-choose-description {
          color: #6b7280;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .features-list {
          margin-bottom: 32px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 8px;
        }

        .feature-icon {
          font-size: 24px;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .feature-content h4 {
          font-size: 16px;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }

        .learn-more-btn {
          background: #ff6b47;
          color: white;
          padding: 14px 32px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .learn-more-btn:hover {
          background: #e55a3a;
          transform: translateY(-2px);
        }

        .adventure-section {
          padding: 80px 0;
          background: #f8fafc;
        }

        .adventure-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .adventure-text h2 {
          font-size: 48px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 24px;
        }

        .adventure-description {
          color: #6b7280;
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .stats-card {
          background: #fce7f3;
          border-radius: 12px;
          padding: 24px;
          margin-bottom: 32px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          text-align: center;
        }

        .stats-card .stat-item h3 {
          font-size: 32px;
          font-weight: bold;
          color: #ff6b47;
          margin-bottom: 8px;
        }

        .stats-card .stat-item p {
          color: #6b7280;
          font-size: 14px;
          margin: 0;
        }

        .adventure-quote {
          color: #6b7280;
          font-size: 16px;
          line-height: 1.6;
          font-style: italic;
        }

        .adventure-image img {
          width: 100%;
          height: 400px;
          object-fit: cover;
          border-radius: 12px;
        }

        .cta {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 80px 0;
          text-align: center;
        }

        .cta-content h2 {
          font-size: 36px;
          font-weight: bold;
          margin-bottom: 16px;
        }

        .cta-content p {
          font-size: 18px;
          margin-bottom: 32px;
          opacity: 0.9;
        }

        @media (max-width: 768px) {
          .hero {
            height: 80vh;
            min-height: 500px;
          }

          .hero-content {
            gap: 40px;
            align-items: center;
            text-align: center;
          }

          .hero-title {
            font-size: 42px;
          }

          .hero-buttons {
            flex-direction: column;
            width: 100%;
            max-width: 300px;
          }

          .search-form {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 20px;
          }

          .search-field input,
          .search-field select {
            padding-left: 16px;
          }

          .input-icon {
            display: none;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .packages-grid {
            grid-template-columns: 1fr;
          }

          .why-choose-content,
          .adventure-content {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .why-choose-text h2,
          .adventure-text h2 {
            font-size: 36px;
          }

          .stats-card {
            grid-template-columns: 1fr;
            gap: 16px;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;