import React, { useState } from 'react';
import { mockState } from '../../services/api';
import { CheckCircle2, Award, Info, X } from 'lucide-react';

const NotificationDropdown = ({ onClose }) => {
  const [notifications, setNotifications] = useState(mockState.notifications);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div style={{
      position: 'absolute',
      right: 0,
      top: '120%',
      width: '320px',
      background: 'var(--bg-secondary)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      padding: '1rem',
      zIndex: 200
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
        <h4 style={{ fontSize: '0.95rem' }}>Notifications</h4>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <button onClick={markAllRead} style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', fontSize: '0.75rem', cursor: 'pointer' }}>
            Mark all read
          </button>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '280px', overflowY: 'auto' }}>
        {notifications.map(n => (
          <div
            key={n._id}
            style={{
              padding: '0.6rem 0.8rem',
              borderRadius: 'var(--radius-sm)',
              background: n.isRead ? 'transparent' : 'rgba(99, 102, 241, 0.08)',
              border: '1px solid var(--border-color)',
              display: 'flex',
              gap: '0.6rem'
            }}
          >
            {n.type === 'certificate' ? <Award size={18} color="#ec4899" /> : <Info size={18} color="#6366f1" />}
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.85rem' }}>{n.title}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationDropdown;
