import express from 'express';
import { raiseInquiry, getMyInquiries } from '../controllers/inquiryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// POST /api/inquiry - Raise inquiry (Customer)
router.post('/', raiseInquiry);

// GET /api/inquiry - Get inquiries (Customer or Admin)
router.get('/', getMyInquiries);

export default router;
