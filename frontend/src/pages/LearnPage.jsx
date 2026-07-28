import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { AuthContext } from '../context/AuthContext';
import QuizPlayer from '../components/courses/QuizPlayer';
import { PlayCircle, CheckCircle2, Circle, Award, BookOpen, ChevronLeft, ArrowRight, HelpCircle } from 'lucide-react';

const LearnPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses } = useContext(CourseContext);
  const { user } = useContext(AuthContext);

  const course = courses.find(c => c._id === courseId) || courses[0];
  const allLessons = course.modules
    ? course.modules.flatMap(m => m.lessons)
    : [];

  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessonIndices, setCompletedLessonIndices] = useState([0]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);

  const currentLesson = allLessons[activeLessonIndex] || {
    title: '1. Welcome to Full-Stack Mastery',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    content: 'Overview of web protocols, client-server models, HTTP requests, and project structure.'
  };

  const handleLessonComplete = (index) => {
    if (!completedLessonIndices.includes(index)) {
      setCompletedLessonIndices(prev => [...prev, index]);
    }
  };

  const progressPercent = Math.round((completedLessonIndices.length / (allLessons.length || 1)) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 70px)' }}>
      {/* Top Header Bar */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border-color)',
        padding: '0.8rem 1.5rem',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Link to={`/courses/${course._id}`} className="btn btn-sm btn-outline">
            <ChevronLeft size={16} /> Course Page
          </Link>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{course.title}</h3>
        </div>

        {/* Overall Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
          <div style={{ width: '180px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.2rem', color: 'var(--text-muted)' }}>
              <span>Course Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div style={{ width: '100%', height: '6px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', background: 'var(--accent-gradient)' }} />
            </div>
          </div>

          <button
            onClick={() => setShowQuiz(!showQuiz)}
            className="btn btn-sm btn-secondary"
            style={{ color: 'var(--accent-primary)' }}
          >
            <HelpCircle size={16} /> Course Quiz
          </button>

          {progressPercent >= 100 && (
            <Link to={`/certificate/${course._id}`} className="btn btn-sm btn-primary">
              <Award size={16} /> Claim Certificate
            </Link>
          )}
        </div>
      </div>

      {/* Main Classroom Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', flex: 1 }}>
        {/* Video / Content Main Area */}
        <div style={{ padding: '2rem', overflowY: 'auto' }}>
          {showQuiz ? (
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <QuizPlayer
                quiz={{ title: `${course.title} - Final Assessment`, passingScorePercent: 70 }}
                onComplete={(res) => {
                  if (res.passed) setQuizPassed(true);
                }}
              />
            </div>
          ) : (
            <div>
              {/* Video Container */}
              <div style={{
                position: 'relative',
                paddingBottom: '56.25%', // 16:9 Aspect Ratio
                height: 0,
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
                background: '#000',
                marginBottom: '1.5rem'
              }}>
                <iframe
                  src={currentLesson.videoUrl}
                  title={currentLesson.title}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Lesson Metadata */}
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h2>{currentLesson.title}</h2>
                  <button
                    onClick={() => handleLessonComplete(activeLessonIndex)}
                    className={`btn btn-sm ${completedLessonIndices.includes(activeLessonIndex) ? 'btn-secondary' : 'btn-primary'}`}
                  >
                    <CheckCircle2 size={16} />
                    {completedLessonIndices.includes(activeLessonIndex) ? 'Completed' : 'Mark as Complete'}
                  </button>
                </div>

                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>
                  {currentLesson.content || 'In this lesson, you will learn key software engineering patterns, live code implementation, and industry best practices.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Lessons Checklist */}
        <div style={{
          background: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-color)',
          padding: '1.25rem',
          overflowY: 'auto'
        }}>
          <h4 style={{ fontSize: '1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={18} color="var(--accent-primary)" /> Modules & Lessons
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {course.modules?.map((mod, mIdx) => (
              <div key={mIdx} style={{ background: 'var(--bg-primary)', borderRadius: 'var(--radius-md)', padding: '0.8rem', border: '1px solid var(--border-color)' }}>
                <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-primary)', marginBottom: '0.6rem' }}>
                  {mod.title}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {mod.lessons?.map((les, lIdx) => {
                    const globalIdx = mIdx * 3 + lIdx;
                    const isDone = completedLessonIndices.includes(globalIdx);
                    const isActive = activeLessonIndex === globalIdx && !showQuiz;

                    return (
                      <button
                        key={lIdx}
                        onClick={() => {
                          setActiveLessonIndex(globalIdx);
                          setShowQuiz(false);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.6rem 0.8rem',
                          borderRadius: 'var(--radius-sm)',
                          background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                          border: `1px solid ${isActive ? 'var(--accent-primary)' : 'transparent'}`,
                          color: 'var(--text-primary)',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          width: '100%'
                        }}
                      >
                        {isDone ? <CheckCircle2 size={16} color="#10b981" /> : <Circle size={16} color="var(--text-muted)" />}
                        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {les.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnPage;
