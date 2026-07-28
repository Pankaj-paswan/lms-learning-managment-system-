import React, { useContext } from 'react';
import { CourseContext } from '../context/CourseContext';
import CourseFilters from '../components/courses/CourseFilters';
import CourseGrid from '../components/courses/CourseGrid';

const CoursesPage = () => {
  const { courses, loading } = useContext(CourseContext);

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.4rem' }}>Course Catalog</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
            Discover industry-aligned courses created by top software engineers and design leaders.
          </p>
        </div>

        <CourseFilters />
        <CourseGrid courses={courses} loading={loading} />
      </div>
    </div>
  );
};

export default CoursesPage;
