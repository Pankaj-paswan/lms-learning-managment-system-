import Quiz from '../models/Quiz.js';
import Enrollment from '../models/Enrollment.js';

// @desc    Get quiz by course ID
// @route   GET /api/quizzes/course/:courseId
// @access  Private
export const getQuizByCourse = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ course: req.params.courseId });
    if (!quiz) {
      return res.status(404).json({ message: 'No quiz found for this course' });
    }
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create or update quiz for a course
// @route   POST /api/quizzes
// @access  Private (Instructor or Admin)
export const createOrUpdateQuiz = async (req, res) => {
  try {
    const { courseId, title, timeLimitMinutes, passingScorePercent, questions } = req.body;

    let quiz = await Quiz.findOne({ course: courseId });

    if (quiz) {
      quiz.title = title || quiz.title;
      quiz.timeLimitMinutes = timeLimitMinutes || quiz.timeLimitMinutes;
      quiz.passingScorePercent = passingScorePercent || quiz.passingScorePercent;
      quiz.questions = questions || quiz.questions;
      const updatedQuiz = await quiz.save();
      return res.json(updatedQuiz);
    } else {
      quiz = new Quiz({
        course: courseId,
        title,
        timeLimitMinutes: timeLimitMinutes || 15,
        passingScorePercent: passingScorePercent || 70,
        questions
      });
      const createdQuiz = await quiz.save();
      return res.status(201).json(createdQuiz);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit quiz answers and calculate score
// @route   POST /api/quizzes/:quizId/submit
// @access  Private
export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body; // Array of selected option indices corresponding to question index
    const quiz = await Quiz.findById(req.params.quizId);

    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    let correctCount = 0;
    quiz.questions.forEach((question, idx) => {
      if (answers[idx] !== undefined && answers[idx] === question.correctAnswer) {
        correctCount++;
      }
    });

    const scorePercent = Math.round((correctCount / quiz.questions.length) * 100);
    const passed = scorePercent >= quiz.passingScorePercent;

    // Update student enrollment record
    const enrollment = await Enrollment.findOne({
      student: req.user._id,
      course: quiz.course
    });

    if (enrollment) {
      enrollment.quizScore = scorePercent;
      enrollment.quizPassed = passed;
      await enrollment.save();
    }

    res.json({
      scorePercent,
      correctCount,
      totalQuestions: quiz.questions.length,
      passed,
      passingScorePercent: quiz.passingScorePercent
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
