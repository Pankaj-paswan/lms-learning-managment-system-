import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { AuthContext } from '../context/AuthContext';
import ReviewList from '../components/courses/ReviewList';
import { Star, Clock, BookOpen, Users, CheckCircle, ShieldCheck, PlayCircle, Lock } from 'lucide-react';
import API, { mockState } from '../services/api';

const CourseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, enrolledCourses, enrollInCourse } = useContext(CourseContext);
  const { user } = useContext(AuthContext);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const found = courses.find(c => c._id === id);
    if (found) {
      setCourse(found);
      setLoading(false);
    } else {
      API.get(`/courses/${id}`)
        .then(res => setCourse(res.data))
        .catch(() => setCourse(mockState.courses[0]))
        .finally(() => setLoading(false));
    }
  }, [id, courses]);

  if (loading || !course) {
    return <div className="container" style={{ padding: '5rem 0', textAlign: 'center' }}>Loading course details...</div>;
  }

  const isEnrolled = enrolledCourses.some(e => (e.course?._id || e.course) === course._id);

  const handleEnrollClick = async () => {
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
    <div style={{ padding: '3rem 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '2.5rem' }}>
          {/* Main Content Column */}
          <div>
            <span className="badge badge-primary" style={{ marginBottom: '0.8rem' }}>{course.category}</span>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', lineHeight: '1.2' }}>{course.title}</h1>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              {course.subtitle || course.description.substring(0, 120) + '...'}
            </p>

            {/* Instructor & Meta */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--accent-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>
                  {course.instructorName?.charAt(0) || 'I'}
                </div>
                <div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created by</p>
                  <strong style={{ fontSize: '0.95rem' }}>{course.instructorName || 'Alex Rivera'}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#fbbf24', fontWeight: 700 }}>
                <Star size={18} fill="#fbbf24" />
                <span>{course.rating || '4.9'}</span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>({course.numReviews || 24} ratings)</span>
              </div>

              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <Users size={16} /> {course.studentsEnrolled || 140} students
              </div>
            </div>

            {/* Overview / Description */}
            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2.5rem' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Course Overview</h3>
              <p style={{ color: 'var(--text-secondary)', whiteSpace: 'pre-line', lineHeight: '1.7' }}>
                {course.description}
              </p>
            </div>

            {/* Curriculum Accordion */}
            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.3rem' }}>Course Curriculum</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {course.modules?.length || 0} Modules • {totalLessons} Lessons
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {course.modules?.map((mod, mIdx) => (
                  <div key={mIdx} style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', padding: '1.25rem' }}>
                    <h4 style={{ fontSize: '1.05rem', marginBottom: '0.8rem', color: 'var(--accent-primary)' }}>
                      {mod.title}
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {mod.lessons?.map((les, lIdx) => (
                        <div key={lIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderTop: lIdx > 0 ? '1px solid var(--border-color)' : 'none', fontSize: '0.9rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)' }}>
                            {les.isFreePreview ? <PlayCircle size={16} color="#10b981" /> : <Lock size={16} color="var(--text-muted)" />}
                            {les.title}
                          </span>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{les.duration || '10 min'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <ReviewList courseId={course._id} />
          </div>

          {/* Sidebar Sticky Card */}
          <div>
            <div className="glass-card" style={{ padding: '1.5rem', position: 'sticky', top: '100px' }}>
              <img
                src={course.thumbnail}
                alt={course.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1.2rem' }}
              />

              <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-primary)' }}>
                  ${course.price || 0}
                </span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '0.5rem', textDecoration: 'line-through' }}>
                  ${(course.price || 0) + 40}
                </span>
              </div>

              <button
                onClick={handleEnrollClick}
                className={`btn btn-lg ${isEnrolled ? 'btn-secondary' : 'btn-primary'}`}
                style={{ width: '100%', marginBottom: '1.2rem' }}
              >
                {isEnrolled ? (
                  <>
                    <CheckCircle size={20} /> Continue Learning
                  </>
                ) : (
                  'Enroll in Course'
                )}
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.85rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '1.2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ShieldCheck size={18} color="#10b981" /> Full Lifetime Access
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <BookOpen size={18} color="#6366f1" /> Interactive Quizzes Included
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={18} color="#ec4899" /> Official Completion Certificate
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
