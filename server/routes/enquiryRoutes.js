import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  createEnquiry,
  listEnquiries,
  updateEnquiryStatus,
} from '../controllers/enquiryController.js';

const router = Router();

// Basic abuse protection on the public form endpoint
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,                  // 10 submissions per IP per window
  message: { message: 'Too many enquiries from this IP, please try again later.' },
});

router.post('/', formLimiter, createEnquiry);

// NOTE: add auth middleware before exposing these in production
router.get('/', listEnquiries);
router.patch('/:id/status', updateEnquiryStatus);

export default router;
