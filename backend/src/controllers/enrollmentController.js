import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Enroll student in a course
// @route   POST /api/enrollments
// @access  Private (Student)
export const enrollCourse = async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });

    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course', enrollment: existingEnrollment });
    }

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course: courseId,
      completedLessons: [],
      progressPercent: 0
    });

    // Update course student count & user enrolled array
    course.studentsEnrolled = (course.studentsEnrolled || 0) + 1;
    await course.save();

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { enrolledCourses: courseId }
    });

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's enrolled courses with progress
// @route   GET /api/enrollments/my-courses
// @access  Private
export const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ student: req.user._id })
      .populate({
        path: 'course',
        populate: { path: 'instructor', select: 'name avatar title' }
      })
      .sort({ updatedAt: -1 });

    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single enrollment status for a course
// @route   GET /api/enrollments/course/:courseId
// @access  Private
export const getEnrollmentStatus = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: req.params.courseId
    }).populate('course');

    if (!enrollment) {
      return res.status(404).json({ isEnrolled: false });
    }

    res.json({ isEnrolled: true, enrollment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update lesson completion progress
// @route   PUT /api/enrollments/progress
// @access  Private
export const updateProgress = async (req, res) => {
  try {
    const { courseId, lessonKey, totalLessons } = req.body;

    let enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    if (!enrollment.completedLessons.includes(lessonKey)) {
      enrollment.completedLessons.push(lessonKey);
    }

    const completedCount = enrollment.completedLessons.length;
    const total = totalLessons || 1;
    enrollment.progressPercent = Math.min(100, Math.round((completedCount / total) * 100));

    if (enrollment.progressPercent >= 100) {
      enrollment.isCompleted = true;
      if (!enrollment.completedAt) enrollment.completedAt = new Date();
    }

    await enrollment.save();
    res.json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
