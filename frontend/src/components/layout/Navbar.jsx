import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to={user ? '/dashboard' : '/'} className="navbar-logo">
        <span className="navbar-logo-mark">DF</span>
        <span>DesignForge <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>AI</span></span>
      </Link>
      <div className="navbar-nav">
        {user ? (
          <>
            <span className="text-sm text-muted" style={{ marginRight: 8 }}>{user.email}</span>
            <button className="btn btn-ghost btn-sm" onClick={() => { logout(); navigate('/'); }}>
              Sign out
            </button>
          </>
        ) : (
          <>
            <Link to="/auth" className="btn btn-ghost btn-sm">Log in</Link>
            <Link to="/auth?mode=signup" className="btn btn-primary btn-sm">Get started</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
