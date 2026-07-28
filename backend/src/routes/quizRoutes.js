import express from 'express';
import {
  getQuizByCourse,
  createOrUpdateQuiz,
  submitQuiz
} from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/course/:courseId', protect, getQuizByCourse);
router.post('/', protect, authorize('instructor', 'admin'), createOrUpdateQuiz);
router.post('/:quizId/submit', protect, submitQuiz);

export default router;
