import React, { useContext } from 'react';
import { CourseContext } from '../../context/CourseContext';
import { Search, Filter } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Web Development',
  'AI & Machine Learning',
  'Design',
  'Mobile Development',
  'Data Science',
  'Cybersecurity'
];

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const CourseFilters = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedLevel,
    setSelectedLevel
  } = useContext(CourseContext);

  return (
    <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {/* Search Bar & Selectors Row */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
            <Search
              size={18}
              style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              placeholder="Search courses, skills, technologies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-control"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <div style={{ minWidth: '140px' }}>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="form-control"
              >
                {LEVELS.map(l => (
                  <option key={l} value={l}>Level: {l}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills Row */}
        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.3rem' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.85rem' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseFilters;
