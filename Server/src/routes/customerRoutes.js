import express from 'express';
import { getCustomerProfile, updateCustomerProfile } from '../controllers/customerController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';

const router = express.Router();

// All customer routes require authentication
router.use(protect);

// Customer self profile routes
router.get('/profile', authorize('Customer'), getCustomerProfile);
router.put('/profile', authorize('Customer'), updateCustomerProfile);

// Admin-accessible customer management routes
router.get('/', authorize('Admin'), async (req, res, next) => {
  try {
    // Admin list of all customers
    res.json({ success: true, message: 'Customer lists endpoint placeholder' });
  } catch (err) {
    next(err);
  }
});

export default router;
