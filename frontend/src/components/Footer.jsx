import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>🏝️ Ceylon Trails</h3>
            <p>Discover amazing travel experiences around the Sri Lanka.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/packages">Packages</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Categories</h4>
            <ul>
              <li><a href="/packages?category=adventure">Adventure</a></li>
              <li><a href="/packages?category=beach">Beach</a></li>
              <li><a href="/packages?category=cultural">Cultural</a></li>
              <li><a href="/packages?category=wildlife">Wildlife</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>📧 info@CeylonTrails.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Travel Street, Adventure City</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 CeylonTrails. All rights reserved.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: #1f2937;
          color: white;
          padding: 48px 0 24px;
          margin-top: 64px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 32px;
          margin-bottom: 32px;
        }

        .footer-section h3 {
          font-size: 24px;
          margin-bottom: 16px;
          color: #667eea;
        }

        .footer-section h4 {
          font-size: 18px;
          margin-bottom: 16px;
          color: #e5e7eb;
        }

        .footer-section p {
          color: #9ca3af;
          line-height: 1.6;
        }

        .footer-section ul {
          list-style: none;
          padding: 0;
        }

        .footer-section ul li {
          margin-bottom: 8px;
        }

        .footer-section ul li a {
          color: #9ca3af;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-section ul li a:hover {
          color: #667eea;
        }

        .footer-bottom {
          border-top: 1px solid #374151;
          padding-top: 24px;
          text-align: center;
          color: #9ca3af;
        }

        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;