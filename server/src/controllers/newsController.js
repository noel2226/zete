import { createNewsArticle, getAllNews, getNewsById } from '../models/newsModel.js'

export async function getNews(req, res) {
  try {
    const articles = await getAllNews()
    return res.json({ status: 'success', results: articles.length, data: articles })
  } catch (error) {
    console.error('Error fetching news:', error.message)
    return res.status(500).json({ status: 'error', message: 'Unable to retrieve news.' })
  }
}

export async function getNewsArticle(req, res) {
  const { id } = req.params
  if (!/^\d+$/.test(id) || Number(id) > 2147483647) {
    return res.status(400).json({ status: 'error', message: 'Invalid article ID.' })
  }

  try {
    const article = await getNewsById(id)
    if (!article) {
      return res.status(404).json({ status: 'error', message: 'News article not found.' })
    }
    return res.json({ status: 'success', data: article })
  } catch (error) {
    console.error('Error fetching news article:', error.message)
    return res.status(500).json({ status: 'error', message: 'Unable to retrieve this article.' })
  }
}

export async function addNewsArticle(req, res) {
  const { title, body, sourceUrl } = req.body ?? {}
  if (typeof title !== 'string' || !title.trim() || typeof body !== 'string' || !body.trim()) {
    return res.status(400).json({ status: 'error', message: 'A title and article body are required.' })
  }

  let articleUrl = null
  if (sourceUrl != null && sourceUrl !== '') {
    const url = typeof sourceUrl === 'string' && URL.canParse(sourceUrl) && new URL(sourceUrl)
    if (!url || !['http:', 'https:'].includes(url.protocol)) {
      return res.status(400).json({ status: 'error', message: 'Enter an HTTP or HTTPS source URL.' })
    }
    articleUrl = url.href
  }

  try {
    const article = await createNewsArticle({
      title: title.trim(),
      body: body.trim(),
      sourceUrl: articleUrl,
      postedBy: req.user.id,
    })
    return res.status(201).json({ status: 'success', data: article })
  } catch (error) {
    console.error('Error creating news article:', error.message)
    return res.status(500).json({ status: 'error', message: 'Unable to publish this article.' })
  }
}
