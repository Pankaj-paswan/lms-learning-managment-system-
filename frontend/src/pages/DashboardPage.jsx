import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import StudentDashboard from '../components/dashboards/StudentDashboard';
import InstructorDashboard from '../components/dashboards/InstructorDashboard';
import AdminDashboard from '../components/dashboards/AdminDashboard';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: '2.5rem 0' }}>
      <div className="container">
        {user?.role === 'admin' ? (
          <AdminDashboard />
        ) : user?.role === 'instructor' ? (
          <InstructorDashboard />
        ) : (
          <StudentDashboard />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
