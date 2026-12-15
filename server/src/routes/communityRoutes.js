import express from 'express'

import {
  getPosts,
  addPost,
  getComments,
  addComment,
} from '../controllers/communityController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

/// Community posts
router.get('/posts', getPosts)
router.post('/posts', protect, addPost)

// Comments belonging to a post
router.get('/posts/:postId/comments', getComments)
router.post('/posts/:postId/comments', protect, addComment)

export default router