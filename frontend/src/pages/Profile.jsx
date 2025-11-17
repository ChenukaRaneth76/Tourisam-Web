import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account and travel packages</p>
        </div>

        <div className="profile-content">
          <div className="profile-card">
            <div className="user-info">
              <div className="avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
              </div>
            </div>
            
            <div className="profile-actions">
              <button onClick={() => navigate('/create-package')} className="btn btn-primary">
                Create New Package
              </button>
              <button onClick={logout} className="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>

          <div className="packages-section">
            <h3>My Packages</h3>
            <p>You haven't created any packages yet.</p>
            <button onClick={() => navigate('/create-package')} className="btn btn-primary">
              Create Your First Package
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-page { padding: 40px 0; }
        .profile-header { text-align: center; margin-bottom: 48px; }
        .profile-header h1 { font-size: 36px; margin-bottom: 16px; }
        .profile-card { background: white; padding: 32px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 32px; }
        .user-info { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
        .avatar { width: 60px; height: 60px; background: #667eea; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: bold; }
        .profile-actions { display: flex; gap: 16px; }
        .packages-section { background: white; padding: 32px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); text-align: center; }
        .packages-section h3 { margin-bottom: 16px; }
      `}</style>
    </div>
  );
};

export default Profile;