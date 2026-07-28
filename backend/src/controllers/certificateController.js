import Certificate from '../models/Certificate.js';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

// @desc    Generate or get certificate for completed course
// @route   POST /api/certificates/generate
// @access  Private
export const generateCertificate = async (req, res) => {
  try {
    const { courseId } = req.body;

    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: courseId
    });

    if (!enrollment || enrollment.progressPercent < 100) {
      return res.status(400).json({
        message: 'Course must be 100% completed to claim certificate'
      });
    }

    let certificate = await Certificate.findOne({
      student: req.user._id,
      course: courseId
    });

    if (certificate) {
      return res.json(certificate);
    }

    const course = await Course.findById(courseId).populate('instructor', 'name');
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const certCode = `LMS-CERT-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    certificate = await Certificate.create({
      certificateId: certCode,
      student: req.user._id,
      studentName: req.user.name,
      course: courseId,
      courseTitle: course.title,
      instructorName: course.instructorName || course.instructor?.name || 'LMS Academy Instructor',
      issueDate: new Date()
    });

    res.status(201).json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get certificate by verification ID
// @route   GET /api/certificates/verify/:certId
// @access  Public
export const verifyCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findOne({
      certificateId: req.params.certId
    });

    if (!certificate) {
      return res.status(404).json({ message: 'Invalid or non-existent Certificate ID' });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's certificates
// @route   GET /api/certificates/my-certificates
// @access  Private
export const getMyCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find({ student: req.user._id })
      .sort({ createdAt: -1 });
    res.json(certificates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
