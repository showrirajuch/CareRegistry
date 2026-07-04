import express from 'express';
import { raiseRequest, getMyRequests } from '../controllers/requestController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

// POST /api/request - Raise request (Customer)
router.post('/', raiseRequest);

// GET /api/request - Get requests (Customer or Admin)
router.get('/', getMyRequests);

export default router;
