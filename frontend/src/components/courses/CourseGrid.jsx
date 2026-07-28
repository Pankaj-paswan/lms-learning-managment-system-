import React from 'react';
import CourseCard from './CourseCard';
import { SearchX } from 'lucide-react';

const CourseGrid = ({ courses, loading }) => {
  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <div style={{
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '3px solid var(--border-color)',
          borderTopColor: 'var(--accent-primary)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>Loading catalog...</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!courses || courses.length === 0) {
    return (
      <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem', marginTop: '1.5rem' }}>
        <SearchX size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
        <h3>No courses found</h3>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
          Try clearing your search query or adjusting selected category filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid-3" style={{ marginTop: '1.5rem' }}>
      {courses.map((course) => (
        <CourseCard key={course._id} course={course} />
      ))}
    </div>
  );
};

export default CourseGrid;
