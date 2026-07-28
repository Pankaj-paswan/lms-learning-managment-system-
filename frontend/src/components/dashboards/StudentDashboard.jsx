import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CourseContext } from '../../context/CourseContext';
import { AuthContext } from '../../context/AuthContext';
import StatCard from '../common/StatCard';
import { BookOpen, Award, CheckCircle2, PlayCircle, Clock } from 'lucide-react';

const StudentDashboard = () => {
  const { user } = useContext(AuthContext);
  const { enrolledCourses, courses } = useContext(CourseContext);

  const activeCourses = enrolledCourses.length > 0
    ? enrolledCourses
    : courses.slice(0, 2).map(c => ({
      _id: `sample-e-${c._id}`,
        course: c,
        progressPercent: c._id === 'c1' ? 65 : 100,
        completedLessons: ['l1', 'l2'],
        isCompleted: c._id === 'c3'
      }));

  const completedCount = activeCourses.filter(e => e.progressPercent >= 100).length;

  return (
    <div>
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(168, 85, 247, 0.15))' }}>
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.4rem' }}>
          Welcome back, <span className="text-gradient">{user?.name || 'Student'}</span>! 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Track your course progress, continue learning, and claim your verified certificates.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          icon={BookOpen}
          title="Enrolled Courses"
          value={activeCourses.length}
          change="Active Learning"
          color="var(--accent-primary)"
        />
        <StatCard
          icon={CheckCircle2}
          title="Completed Courses"
          value={completedCount}
          change={`${Math.round((completedCount / (activeCourses.length || 1)) * 100)}% Rate`}
          color="var(--success)"
        />
        <StatCard
          icon={Award}
          title="Certificates Unlocked"
          value={completedCount}
          change="Official Credentials"
          color="#ec4899"
        />
      </div>

      {/* Enrolled Courses Grid */}
      <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>In-Progress Courses</h2>

      <div className="grid-2">
        {activeCourses.map((e) => {
          const c = e.course || courses[0];
          return (
            <div key={e._id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
              <img
                src={c.thumbnail}
                alt={c.title}
                style={{ width: '120px', height: '90px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
              />
              <div style={{ flex: 1 }}>
                <span className="badge badge-primary" style={{ marginBottom: '0.4rem' }}>{c.category}</span>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.4rem', lineClamp: 1 }}>{c.title}</h4>

                {/* Progress Bar */}
                <div style={{ marginBottom: '0.8rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem', color: 'var(--text-muted)' }}>
                    <span>Progress</span>
                    <span>{e.progressPercent || 0}%</span>
                  </div>
                  <div style={{ width: '100%', height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                    <div style={{
                      width: `${e.progressPercent || 0}%`,
                      height: '100%',
                      background: 'var(--accent-gradient)',
                      borderRadius: 'var(--radius-full)'
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem' }}>
                  <Link to={`/learn/${c._id}`} className="btn btn-sm btn-primary">
                    <PlayCircle size={15} /> Continue Learning
                  </Link>

                  {e.progressPercent >= 100 && (
                    <Link to={`/certificate/${c._id}`} className="btn btn-sm btn-secondary" style={{ color: '#ec4899' }}>
                      <Award size={15} /> Certificate
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentDashboard;
