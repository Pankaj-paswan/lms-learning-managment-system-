import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Get all courses with optional search/filtering
// @route   GET /api/courses
// @access  Public
export const getCourses = async (req, res) => {
  try {
    const { category, search, level, priceSort } = req.query;
    let query = { isPublished: true };

    if (category && category !== 'All') {
      query.category = category;
    }

    if (level && level !== 'All') {
      query.level = level;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { subtitle: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOptions = { createdAt: -1 };
    if (priceSort === 'low') sortOptions = { price: 1 };
    if (priceSort === 'high') sortOptions = { price: -1 };
    if (priceSort === 'rating') sortOptions = { rating: -1 };

    const courses = await Course.find(query)
      .populate('instructor', 'name avatar title')
      .sort(sortOptions);

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single course by ID
// @route   GET /api/courses/:id
// @access  Public
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name avatar bio title');

    if (course) {
      res.json(course);
    } else {
      res.status(404).json({ message: 'Course not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new course
// @route   POST /api/courses
// @access  Private (Instructor or Admin)
export const createCourse = async (req, res) => {
  try {
    const { title, subtitle, description, category, level, price, thumbnail, modules } = req.body;

    const course = new Course({
      title,
      subtitle: subtitle || '',
      description,
      category,
      level: level || 'Beginner',
      price: price || 0,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
      instructor: req.user._id,
      instructorName: req.user.name,
      modules: modules || [],
      isPublished: true
    });

    const createdCourse = await course.save();

    // Attach course to user's created courses
    await User.findByIdAndUpdate(req.user._id, {
      $push: { createdCourses: createdCourse._id }
    });

    res.status(201).json(createdCourse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update course
// @route   PUT /api/courses/:id
// @access  Private (Instructor owner or Admin)
export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this course' });
    }

    const { title, subtitle, description, category, level, price, thumbnail, modules, isPublished } = req.body;

    course.title = title || course.title;
    course.subtitle = subtitle !== undefined ? subtitle : course.subtitle;
    course.description = description || course.description;
    course.category = category || course.category;
    course.level = level || course.level;
    course.price = price !== undefined ? price : course.price;
    course.thumbnail = thumbnail || course.thumbnail;
    if (modules) course.modules = modules;
    if (isPublished !== undefined) course.isPublished = isPublished;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete course
// @route   DELETE /api/courses/:id
// @access  Private (Instructor owner or Admin)
export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this course' });
    }

    await course.deleteOne();
    res.json({ message: 'Course removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get courses created by current instructor
// @route   GET /api/courses/instructor/my-courses
// @access  Private (Instructor or Admin)
export const getInstructorCourses = async (req, res) => {
  try {
    const courses = await Course.find({ instructor: req.user._id }).sort({ createdAt: -1 });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
