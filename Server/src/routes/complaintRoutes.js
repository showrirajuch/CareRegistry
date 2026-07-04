import express from 'express';
import { check } from 'express-validator';
import { 
  raiseComplaint, 
  getComplaints, 
  getComplaintById, 
  updateComplaintStatus, 
  assignAgent, 
  addComment 
} from '../controllers/complaintController.js';
import { protect } from '../middleware/auth.js';
import { authorize } from '../middleware/roleAuth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

// Protect all complaint routes
router.use(protect);

// POST /api/complaints - Raise complaint (Customer)
router.post(
  '/',
  authorize('Customer'),
  upload.array('attachments', 5), // Allow up to 5 file uploads
  [
    check('title', 'Title is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('category', 'Category is required').not().isEmpty()
  ],
  raiseComplaint
);

// GET /api/complaints - Get filtered list of complaints (Customer, Agent, or Admin)
router.get('/', getComplaints);

// GET /api/complaints/:id - Get complaint detail by ID (Customer, Agent, or Admin)
router.get('/:id', getComplaintById);

// PUT /api/complaints/:id - Update status (Agent or Admin)
router.put(
  '/:id',
  authorize('Agent', 'Admin'),
  [
    check('status', 'Status must be Pending, Assigned, In Progress, Resolved, or Closed')
      .isIn(['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed'])
  ],
  updateComplaintStatus
);

// PUT /api/complaints/:id/assign - Assign agent to complaint (Admin only)
router.put(
  '/:id/assign',
  authorize('Admin'),
  [
    check('agentId', 'Agent ID is required').not().isEmpty()
  ],
  assignAgent
);

// POST /api/complaints/:id/comments - Add external reply or internal agent notes
router.post(
  '/:id/comments',
  authorize('Customer', 'Agent', 'Admin'),
  [
    check('message', 'Message cannot be empty').not().isEmpty()
  ],
  addComment
);

export default router;
