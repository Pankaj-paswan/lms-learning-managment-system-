import React from 'react';
import { GraduationCap, Github, Twitter, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0 1.5rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '2.5rem',
          borderBottom: '1px solid var(--border-color)'
        }}>
          <div>
            <div className="brand-logo" style={{ marginBottom: '1rem' }}>
              <div className="brand-icon">
                <GraduationCap size={20} />
              </div>
              <span>Edu<span className="text-gradient">Pulse</span></span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Next-generation Learning Management System powering interactive education, course authoring, and skill certification.
            </p>
            <div style={{ display: 'flex', gap: '0.8rem' }}>
              <div style={{ background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}><Github size={16} /></div>
              <div style={{ background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}><Twitter size={16} /></div>
              <div style={{ background: 'var(--bg-tertiary)', padding: '0.5rem', borderRadius: '50%', cursor: 'pointer' }}><Linkedin size={16} /></div>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <li><a href="/courses">All Courses</a></li>
              <li><a href="/dashboard">Student Portal</a></li>
              <li><a href="/dashboard">Instructor Studio</a></li>
              <li><a href="/dashboard">Admin Control Center</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Tech Stack</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <li>Frontend: React 18 + Vite</li>
              <li>Backend: Node.js + Express</li>
              <li>Database: MongoDB + Mongoose</li>
              <li>Auth: JSON Web Tokens (JWT)</li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Quick Access</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Test role permissions using pre-configured credentials:
            </p>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <p>• Student: student@lms.com</p>
              <p>• Instructor: instructor@lms.com</p>
              <p>• Admin: admin@lms.com</p>
              <p style={{ marginTop: '0.3rem', fontStyle: 'italic' }}>Password: password123</p>
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          paddingTop: '1.5rem',
          fontSize: '0.85rem',
          color: 'var(--text-muted)'
        }}>
          <p>© 2026 EduPulse LMS Platform. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            Built with <Heart size={14} color="#ec4899" fill="#ec4899" /> by Antigravity
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
