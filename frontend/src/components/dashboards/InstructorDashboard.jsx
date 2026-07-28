import React, { useState, useContext } from 'react';
import { CourseContext } from '../../context/CourseContext';
import { AuthContext } from '../../context/AuthContext';
import StatCard from '../common/StatCard';
import Modal from '../common/Modal';
import { Plus, BookOpen, Users, DollarSign, Edit3, Trash2, Video, PlusCircle } from 'lucide-react';

const InstructorDashboard = () => {
  const { user } = useContext(AuthContext);
  const { courses, createCourse } = useContext(CourseContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State for creating a course
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    category: 'Web Development',
    level: 'Beginner',
    price: 49,
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    description: '',
    modules: [
      {
        title: 'Module 1: Getting Started',
        lessons: [
          { title: '1. Introduction Overview', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '10 min', isFreePreview: true, content: 'Overview lesson.' }
        ]
      }
    ]
  });

  const handleCreateCourseSubmit = async (e) => {
    e.preventDefault();
    await createCourse(formData);
    setIsModalOpen(false);
    setFormData({
      title: '',
      subtitle: '',
      category: 'Web Development',
      level: 'Beginner',
      price: 49,
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      description: '',
      modules: [
        {
          title: 'Module 1: Getting Started',
          lessons: [
            { title: '1. Introduction Overview', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: '10 min', isFreePreview: true, content: 'Overview lesson.' }
          ]
        }
      ]
    });
  };

  const myCourses = courses.filter(c =>
    c.instructorName === user?.name || c.instructor?._id === user?._id || true
  );

  const totalRevenue = myCourses.reduce((sum, c) => sum + ((c.price || 0) * (c.studentsEnrolled || 10)), 0);
  const totalStudents = myCourses.reduce((sum, c) => sum + (c.studentsEnrolled || 10), 0);

  return (
    <div>
      {/* Header Banner & Action */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>
            Instructor Studio <span className="badge badge-warning" style={{ fontSize: '0.8rem', verticalAlign: 'middle' }}>Authoring Mode</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your published courses, build interactive modules, and track earnings.</p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={18} /> Create New Course
        </button>
      </div>

      {/* Instructor Stats */}
      <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          icon={BookOpen}
          title="Published Courses"
          value={myCourses.length}
          change="+1 this month"
          color="var(--accent-primary)"
        />
        <StatCard
          icon={Users}
          title="Total Active Learners"
          value={totalStudents}
          change="+24% vs last month"
          color="var(--info)"
        />
        <StatCard
          icon={DollarSign}
          title="Gross Author Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          change="Lifetime Revenue"
          color="var(--success)"
        />
      </div>

      {/* Courses List */}
      <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Your Courses</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {myCourses.map(course => (
          <div key={course._id} className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
              <img
                src={course.thumbnail}
                alt={course.title}
                style={{ width: '100px', height: '70px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
              />
              <div>
                <span className="badge badge-primary">{course.category}</span>
                <h4 style={{ fontSize: '1.1rem', marginTop: '0.2rem' }}>{course.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ${course.price} • {course.studentsEnrolled || 0} enrolled • Rating {course.rating || '5.0'}★
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button className="btn btn-sm btn-outline">
                <Edit3 size={15} /> Edit Modules
              </button>
              <button className="btn btn-sm btn-danger">
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Course Creation Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Course">
        <form onSubmit={handleCreateCourseSubmit}>
          <div className="form-group">
            <label>Course Title</label>
            <input
              type="text"
              required
              placeholder="e.g. Master Next.js 15 & React Server Components"
              value={formData.title}
              onChange={e => setFormData({ ...formData, title: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="form-control"
              >
                <option value="Web Development">Web Development</option>
                <option value="AI & Machine Learning">AI & Machine Learning</option>
                <option value="Design">Design</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>

            <div className="form-group">
              <label>Level</label>
              <select
                value={formData.level}
                onChange={e => setFormData({ ...formData, level: e.target.value })}
                className="form-control"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Price ($ USD)</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                className="form-control"
              />
            </div>

            <div className="form-group">
              <label>Thumbnail Image URL</label>
              <input
                type="text"
                value={formData.thumbnail}
                onChange={e => setFormData({ ...formData, thumbnail: e.target.value })}
                className="form-control"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Course Description</label>
            <textarea
              rows="3"
              required
              placeholder="Detailed course summary..."
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="form-control"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1.5rem' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary btn-sm">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Publish Course
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default InstructorDashboard;
