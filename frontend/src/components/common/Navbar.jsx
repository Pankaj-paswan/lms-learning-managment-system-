import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { ThemeContext } from '../../context/ThemeContext';
import {
  GraduationCap,
  Sun,
  Moon,
  User,
  LogOut,
  BookOpen,
  LayoutDashboard,
  ShieldCheck,
  Search,
  Bell
} from 'lucide-react';
import NotificationDropdown from './NotificationDropdown';

const Navbar = () => {
  const { user, logout, loginAsSample } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <span>Edu<span className="text-gradient">Pulse</span></span>
        </Link>

        {/* Navigation Links */}
        <ul className="nav-links">
          <li>
            <Link to="/" className="nav-link">Home</Link>
          </li>
          {user?.role !== 'admin' && (
            <li>
              <Link to="/courses" className="nav-link">Explore Courses</Link>
            </li>
          )}

          {user && (
            <li>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
            </li>
          )}

          {user?.role === 'admin' && (
            <li>
              <Link to="/dashboard" className="nav-link" style={{ color: '#ec4899', fontWeight: 600 }}>
                Admin Portal
              </Link>
            </li>
          )}
        </ul>

        {/* Quick Sample Switcher & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Quick role selector for testing */}
          {!user ? (
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button
                className="btn btn-sm btn-outline"
                title="Quick login as Student"
                onClick={() => { loginAsSample('student'); navigate('/dashboard'); }}
              >
                Quick Student
              </button>
              <button
                className="btn btn-sm btn-outline"
                title="Quick login as Instructor"
                onClick={() => { loginAsSample('instructor'); navigate('/dashboard'); }}
              >
                Quick Instructor
              </button>
              <button
                className="btn btn-sm btn-outline"
                title="Quick login as Admin"
                onClick={() => { loginAsSample('admin'); navigate('/dashboard'); }}
              >
                Quick Admin
              </button>
            </div>
          ) : null}

          {/* Theme Switcher Button */}
          <button
            className="btn btn-sm btn-outline"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
            style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0 }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notifications Dropdown */}
          {user && (
            <div style={{ position: 'relative' }}>
              <button
                className="btn btn-sm btn-outline"
                onClick={() => setShowNotifications(!showNotifications)}
                style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0, position: 'relative' }}
              >
                <Bell size={18} />
                <span style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#ec4899',
                  borderRadius: '50%'
                }} />
              </button>

              {showNotifications && (
                <NotificationDropdown onClose={() => setShowNotifications(false)} />
              )}
            </div>
          )}

          {/* User Auth Buttons or User Avatar Menu */}
          {user ? (
            <>
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: 'var(--radius-full)',
                    cursor: 'pointer',
                    color: 'var(--text-primary)'
                  }}
                >
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: 'var(--accent-gradient)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#fff'
                  }}>
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user.name.split(' ')[0]}</span>
                  <span className={`badge ${user.role === 'admin' ? 'badge-danger' : user.role === 'instructor' ? 'badge-warning' : 'badge-primary'}`} style={{ fontSize: '0.65rem' }}>
                    {user.role}
                  </span>
                </button>

                {showUserMenu && (
                  <div style={{
                    position: 'absolute',
                    right: 0,
                    top: '120%',
                    width: '220px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-lg)',
                    padding: '0.5rem',
                    zIndex: 200
                  }}>
                    <div style={{ padding: '0.5rem 0.8rem', borderBottom: '1px solid var(--border-color)' }}>
                      <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>{user.name}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{user.email}</p>
                    </div>
                    <Link
                      to="/dashboard"
                      onClick={() => setShowUserMenu(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.6rem 0.8rem',
                        fontSize: '0.9rem',
                        color: 'var(--text-primary)',
                        borderRadius: 'var(--radius-sm)'
                      }}
                    >
                      <LayoutDashboard size={16} /> My Dashboard
                    </Link>
                    <button
                      onClick={handleLogout}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        width: '100%',
                        padding: '0.6rem 0.8rem',
                        fontSize: '0.9rem',
                        color: 'var(--danger)',
                        background: 'none',
                        border: 'none',
                        borderRadius: 'var(--radius-sm)',
                        cursor: 'pointer',
                        textAlign: 'left'
                      }}
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
              <button
                className="btn btn-sm btn-outline"
                onClick={handleLogout}
                style={{ minWidth: '96px' }}
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <Link to="/login" className="btn btn-sm btn-outline">Login</Link>
              <Link to="/register" className="btn btn-sm btn-primary">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
