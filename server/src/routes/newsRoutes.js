import express from 'express'
import { addNewsArticle, getNews, getNewsArticle } from '../controllers/newsController.js'
import { protect } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', getNews)
router.get('/:id', getNewsArticle)
router.post('/', protect, addNewsArticle)

export default router
