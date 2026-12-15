
import express from 'express'

import {
  getScholarships,
  getScholarship,
  addScholarship,
} from '../controllers/scholarshipController.js'

import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

// GET /api/scholarships
router.get('/', getScholarships)

// GET /api/scholarships/:id
router.get('/:id', getScholarship)

// POST /api/scholarships
router.post('/', protect, addScholarship)

export default router
