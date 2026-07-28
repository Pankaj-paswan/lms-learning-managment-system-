import React, { createContext, useState, useEffect, useContext } from 'react';
import API, { mockState } from '../services/api';
import { AuthContext } from './AuthContext';

export const CourseContext = createContext();

export const CourseProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState(mockState.courses);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await API.get('/courses', {
        params: {
          category: selectedCategory,
          search: searchQuery,
          level: selectedLevel
        }
      });
      setCourses(res.data);
    } catch (error) {
      console.warn('Backend API offline, using local course state.');
      let filtered = [...mockState.courses];
      if (selectedCategory !== 'All') {
        filtered = filtered.filter(c => c.category === selectedCategory);
      }
      if (selectedLevel !== 'All') {
        filtered = filtered.filter(c => c.level === selectedLevel);
      }
      if (searchQuery) {
        filtered = filtered.filter(c =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }
      setCourses(filtered);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyEnrollments = async () => {
    if (!user) return;
    try {
      const res = await API.get('/enrollments/my-courses');
      setEnrolledCourses(res.data);
    } catch (error) {
      // Fallback for client preview
      setEnrolledCourses(mockState.enrollments);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [selectedCategory, selectedLevel, searchQuery]);

  useEffect(() => {
    if (user) {
      fetchMyEnrollments();
    }
  }, [user]);

  const createCourse = async (courseData) => {
    try {
      const res = await API.post('/courses', courseData);
      setCourses((prev) => [res.data, ...prev]);
      mockState.courses.unshift(res.data);
      return res.data;
    } catch (error) {
      const newCourse = {
        _id: `c-${Date.now()}`,
        ...courseData,
        rating: 5.0,
        numReviews: 0,
        studentsEnrolled: 0,
        instructorName: user?.name || 'Instructor',
        instructor: { _id: user?._id || 'u1', name: user?.name || 'Instructor' }
      };
      setCourses((prev) => [newCourse, ...prev]);
      mockState.courses.unshift(newCourse);
      return newCourse;
    }
  };

  const enrollInCourse = async (courseId) => {
    try {
      const res = await API.post('/enrollments', { courseId });
      fetchMyEnrollments();
      return res.data;
    } catch (error) {
      const course = courses.find(c => c._id === courseId);
      const mockEnrollment = {
        _id: `e-${Date.now()}`,
        course: course,
        completedLessons: [],
        progressPercent: 0,
        isCompleted: false
      };
      setEnrolledCourses(prev => [mockEnrollment, ...prev]);
      mockState.enrollments.push(mockEnrollment);
      return mockEnrollment;
    }
  };

  return (
    <CourseContext.Provider
      value={{
        courses,
        enrolledCourses,
        loading,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedLevel,
        setSelectedLevel,
        fetchCourses,
        createCourse,
        enrollInCourse,
        fetchMyEnrollments
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};
