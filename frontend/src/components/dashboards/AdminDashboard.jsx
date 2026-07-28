import React, { useState, useEffect, useContext } from 'react';
import API from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import StatCard from '../common/StatCard';
import { Users, BookOpen, DollarSign, Shield, ShieldCheck, UserCheck, Trash2, Key, Eye, EyeOff, Edit3 } from 'lucide-react';

  

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const [usersList, setUsersList] = useState([]);
  const [coursesList, setCoursesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCourses = async () => {
    if (!user || user.role !== 'admin') return;
    try {
      const res = await API.get('/admin/courses');
      setCoursesList(res.data);
    } catch (err) {
      // ignore for now
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      if (!user || user.role !== 'admin') return;
      setLoading(true);
      try {
        const res = await API.get('/admin/users');
        setUsersList(res.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
    fetchCourses();
    // Poll for new users every 10 seconds while admin is active
    const interval = setInterval(fetchUsers, 10000);
    return () => clearInterval(interval);
  }, [user]);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await API.put(`/admin/users/${userId}/role`, { role: newRole });
      setUsersList(prev => prev.map(u => u._id === userId ? { ...u, role: newRole } : u));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await API.delete(`/admin/users/${userId}`);
      setUsersList(prev => prev.filter(u => u._id !== userId));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleTogglePublish = async (courseId, isPublished) => {
    try {
      await API.put(`/courses/${courseId}`, { isPublished: !isPublished });
      setCoursesList(prev => prev.map(c => c._id === courseId ? { ...c, isPublished: !isPublished } : c));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      await API.delete(`/courses/${courseId}`);
      setCoursesList(prev => prev.filter(c => c._id !== courseId));
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  const totalStudents = usersList.filter(u => u.role === 'student').length;
  const totalInstructors = usersList.filter(u => u.role === 'instructor').length;

  return (
    <div>
      {/* Admin Title */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          Platform Super-Admin Portal <ShieldCheck size={28} color="#ec4899" />
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Monitor system health, manage user authorization roles, review financial volume, and moderate platform content.
        </p>
      </div>

      {/* Admin Stats Grid */}
      <div className="grid-4" style={{ marginBottom: '2.5rem' }}>
        <StatCard
          icon={Users}
          title="Total Platform Users"
          value={usersList.length}
          change="Registered accounts"
          color="var(--accent-primary)"
        />
        <StatCard
          icon={UserCheck}
          title="Active Students"
          value={totalStudents}
          change="80% active"
          color="var(--info)"
        />
        <StatCard
          icon={Shield}
          title="Verified Instructors"
          value={totalInstructors}
          change="Approved authors"
          color="var(--warning)"
        />
        <StatCard
          icon={DollarSign}
          title="Platform Volume"
          value="$148,250"
          change="+18% growth"
          color="var(--success)"
        />
      </div>

      {/* User Management Table */}
      {loading && <div>Loading users...</div>}
      {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
          <h3 style={{ fontSize: '1.2rem' }}>User Authorization & Accounts</h3>
          <span className="badge badge-info">{usersList.length} Total Users</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 1rem' }}>User</th>
                <th style={{ padding: '0.75rem 1rem' }}>Email</th>
                <th style={{ padding: '0.75rem 1rem' }}>Current Role</th>
                <th style={{ padding: '0.75rem 1rem' }}>Joined Date</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersList.map(u => (
                <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>{u.name}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{u.email}</td>
                  <td style={{ padding: '1rem' }}>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      className="form-control"
                      style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem', width: '130px' }}
                    >
                      <option value="student">Student</option>
                      <option value="instructor">Instructor</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-muted)' }}>{u.createdAt}</td>
                  <td style={{ padding: '1rem', textAlign: 'right' }}>
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="btn btn-sm btn-danger"
                      title="Delete User Account"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
        {/* Manage Courses Table */}
        <div style={{ height: '24px' }} />
        <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
            <h3 style={{ fontSize: '1.2rem' }}>Manage Courses (All Fields)</h3>
            <span className="badge badge-info">{coursesList.length} Courses</span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Title</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Instructor</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Price</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Published</th>
                  <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {coursesList.map(c => (
                  <tr key={c._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>{c.title}</td>
                    <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{c.category}</td>
                    <td style={{ padding: '1rem' }}>{c.instructor?.name || c.instructorName}</td>
                    <td style={{ padding: '1rem' }}>${c.price}</td>
                    <td style={{ padding: '1rem' }}>{c.isPublished ? 'Yes' : 'No'}</td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <button onClick={() => handleTogglePublish(c._id, c.isPublished)} className="btn btn-sm btn-outline" style={{ marginRight: '0.5rem' }} title="Toggle Publish">
                        {c.isPublished ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                      <button onClick={() => handleDeleteCourse(c._id)} className="btn btn-sm btn-danger" title="Delete Course">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
    </div>
  );
};

export default AdminDashboard;
