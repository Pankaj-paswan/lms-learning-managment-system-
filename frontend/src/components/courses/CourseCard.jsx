import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Star, Clock, BookOpen, Users, CheckCircle } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { CourseContext } from '../../context/CourseContext';

const CourseCard = ({ course }) => {
  const { user } = useContext(AuthContext);
  const { enrolledCourses, enrollInCourse } = useContext(CourseContext);
  const navigate = useNavigate();

  const isEnrolled = enrolledCourses.some(e =>
    (e.course?._id || e.course) === course._id
  );

  const handleEnrollClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    if (isEnrolled) {
      navigate(`/learn/${course._id}`);
      return;
    }
    await enrollInCourse(course._id);
    navigate(`/learn/${course._id}`);
  };

  const totalLessons = course.modules
    ? course.modules.reduce((acc, m) => acc + (m.lessons ? m.lessons.length : 0), 0)
    : 12;

  return (
    <Link to={`/courses/${course._id}`} className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Thumbnail */}
      <div style={{ position: 'relative', height: '190px', width: '100%', overflow: 'hidden' }}>
        <img
          src={course.thumbnail}
          alt={course.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
          onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', top: '12px', left: '12px' }}>
          <span className="badge badge-primary">{course.category}</span>
        </div>
        <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
          <span className="badge badge-info">{course.level}</span>
        </div>
      </div>

      {/* Card Content */}
      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Rating & Enrolled Count */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', fontSize: '0.85rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#fbbf24', fontWeight: 700 }}>
            <Star size={16} fill="#fbbf24" />
            <span>{course.rating || '4.9'}</span>
            <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({course.numReviews || 18})</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-muted)' }}>
            <Users size={14} />
            <span>{course.studentsEnrolled || 120} learners</span>
          </div>
        </div>

        {/* Course Title */}
        <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {course.title}
        </h3>

        {/* Instructor */}
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          By <strong style={{ color: 'var(--text-primary)' }}>{course.instructorName || course.instructor?.name || 'Instructor'}</strong>
        </p>

        {/* Modules/Lessons Summary */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          paddingTop: '0.8rem',
          borderTop: '1px solid var(--border-color)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: '1.2rem',
          marginTop: 'auto'
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <BookOpen size={14} /> {course.modules ? course.modules.length : 3} Modules
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={14} /> {totalLessons} Lessons
          </span>
        </div>

        {/* Price & Action Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
              ${course.price || 0}
            </span>
          </div>

          <button
            onClick={handleEnrollClick}
            className={`btn btn-sm ${isEnrolled ? 'btn-secondary' : 'btn-primary'}`}
          >
            {isEnrolled ? (
              <>
                <CheckCircle size={15} /> Continue
              </>
            ) : (
              'Enroll Now'
            )}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
