import React from 'react';

const StatCard = ({ icon: Icon, title, value, change, color }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
      <div style={{
        width: '54px',
        height: '54px',
        borderRadius: 'var(--radius-md)',
        background: color || 'var(--accent-glow)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff'
      }}>
        {Icon && <Icon size={26} />}
      </div>
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 600 }}>{title}</p>
        <h2 style={{ fontSize: '1.8rem', marginTop: '0.1rem' }}>{value}</h2>
        {change && (
          <p style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 600, marginTop: '0.2rem' }}>
            {change}
          </p>
        )}
      </div>
    </div>
  );
};

export default StatCard;
