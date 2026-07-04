import express from 'express';
import { submitFeedback, getFeedback } from '../controllers/feedbackController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// POST /api/feedback - Submit feedback (Customer)
router.post('/', submitFeedback);

// GET /api/feedback - Get feedback reviews (Admin or Agent)
router.get('/', getFeedback);

export default router;
