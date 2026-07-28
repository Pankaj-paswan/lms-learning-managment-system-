import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { AuthContext } from '../context/AuthContext';
import CourseCard from '../components/courses/CourseCard';
import { GraduationCap, Sparkles, BookOpen, ShieldCheck, Award, Users, ArrowRight, PlayCircle } from 'lucide-react';

const HomePage = () => {
  const { courses } = useContext(CourseContext);
  const { user, loginAsSample } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Banner Section */}
      <section style={{
        padding: '5rem 0 4rem 0',
        background: 'radial-gradient(circle at 50% 20%, rgba(99, 102, 241, 0.18) 0%, transparent 60%)'
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: '#818cf8',
            fontSize: '0.85rem',
            fontWeight: 700,
            marginBottom: '1.5rem'
          }}>
            <Sparkles size={16} /> Next-Gen Learning Management System 2026
          </div>

          <h1 style={{ fontSize: '3.4rem', fontWeight: 800, maxWidth: '900px', margin: '0 auto 1.2rem auto', lineHeight: '1.15' }}>
            Elevate Your Skills with <span className="text-gradient">Interactive Courses & Certifications</span>
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', maxWidth: '680px', margin: '0 auto 2.5rem auto' }}>
            Master web development, AI engineering, UI/UX design, and cloud architecture through hands-on lessons, interactive quizzes, and verified digital certificates.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary btn-lg">
              Explore Catalog <ArrowRight size={20} />
            </Link>

            {!user ? (
              <button
                className="btn btn-secondary btn-lg"
                onClick={() => { loginAsSample('student'); navigate('/dashboard'); }}
              >
                <PlayCircle size={20} /> Quick Student Portal
              </button>
            ) : (
              <Link to="/dashboard" className="btn btn-secondary btn-lg">
                Go to Dashboard
              </Link>
            )}
          </div>

          {/* Quick Metrics Bar */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '4rem',
            padding: '2rem',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--glass-bg)',
            border: 'var(--glass-border)'
          }}>
            <div>
              <h2 className="text-gradient" style={{ fontSize: '2.2rem' }}>50,000+</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Learners</p>
            </div>
            <div>
              <h2 className="text-gradient" style={{ fontSize: '2.2rem' }}>120+</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Expert Instructors</p>
            </div>
            <div>
              <h2 className="text-gradient" style={{ fontSize: '2.2rem' }}>98.4%</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Quiz Pass Rate</p>
            </div>
            <div>
              <h2 className="text-gradient" style={{ fontSize: '2.2rem' }}>100%</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Verified Certificates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
            <div>
              <span className="badge badge-primary">Curated Selection</span>
              <h2 style={{ fontSize: '2rem', marginTop: '0.3rem' }}>Featured Courses</h2>
            </div>
            <Link to="/courses" className="btn btn-secondary btn-sm">
              View All Courses <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {courses.slice(0, 3).map((c) => (
              <CourseCard key={c._id} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section style={{ padding: '4rem 0', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '2.2rem' }}>Built for Students, Authors, & Admins</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Full-stack features crafted for a seamless learning lifecycle.</p>
          </div>

          <div className="grid-3">
            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ background: 'rgba(99, 102, 241, 0.15)', width: '50px', height: '50px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8', marginBottom: '1.2rem' }}>
                <BookOpen size={26} />
              </div>
              <h3>Interactive Classroom</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                Structured video streaming, lesson progress tracking, resource attachments, and instant lesson notes.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ background: 'rgba(16, 185, 129, 0.15)', width: '50px', height: '50px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#34d399', marginBottom: '1.2rem' }}>
                <ShieldCheck size={26} />
              </div>
              <h3>Smart Quiz Engine</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                Automated quiz grading with timed questions, pass mark constraints, and detailed explanations.
              </p>
            </div>

            <div className="glass-card" style={{ padding: '2rem' }}>
              <div style={{ background: 'rgba(236, 72, 153, 0.15)', width: '50px', height: '50px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ec4899', marginBottom: '1.2rem' }}>
                <Award size={26} />
              </div>
              <h3>Verified Credentials</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
                Generate official completion certificates with unique ID verification codes and PDF export.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
