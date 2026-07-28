import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CourseContext } from '../context/CourseContext';
import { AuthContext } from '../context/AuthContext';
import CertificateView from '../components/courses/CertificateView';

const CertificatePage = () => {
  const { courseId } = useParams();
  const { courses } = useContext(CourseContext);
  const { user } = useContext(AuthContext);

  const course = courses.find(c => c._id === courseId) || courses[0];

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="container" style={{ maxWidth: '950px' }}>
        <CertificateView
          studentName={user?.name || 'Jordan Lee'}
          courseTitle={course?.title || 'Full-Stack Web Development Bootcamp'}
          instructorName={course?.instructorName || 'Alex Rivera'}
          issueDate={new Date()}
        />
      </div>
    </div>
  );
};

export default CertificatePage;
