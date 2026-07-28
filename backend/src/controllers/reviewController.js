import Review from '../models/Review.js';
import Course from '../models/Course.js';

// @desc    Get reviews for a course
// @route   GET /api/reviews/course/:courseId
// @access  Public
export const getCourseReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ course: req.params.courseId })
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add review for a course
// @route   POST /api/reviews
// @access  Private
export const addReview = async (req, res) => {
  try {
    const { courseId, rating, comment } = req.body;

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      course: courseId
    });

    if (alreadyReviewed) {
      alreadyReviewed.rating = rating;
      alreadyReviewed.comment = comment;
      await alreadyReviewed.save();
    } else {
      await Review.create({
        user: req.user._id,
        userName: req.user.name,
        userAvatar: req.user.avatar || '',
        course: courseId,
        rating: Number(rating),
        comment
      });
    }

    // Recalculate course average rating
    const reviews = await Review.find({ course: courseId });
    const avgRating =
      reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

    course.numReviews = reviews.length;
    course.rating = Math.round(avgRating * 10) / 10;
    await course.save();

    res.status(201).json({ message: 'Review saved successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
