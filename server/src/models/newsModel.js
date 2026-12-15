import pool from '../config/db.js'

const selectNews = `
  SELECT
    news.id,
    news.title,
    news.body,
    news.source_url AS "sourceUrl",
    news.posted_by AS "postedBy",
    users.full_name AS "postedByName",
    news.created_at AS "createdAt"
  FROM news
  LEFT JOIN users ON users.id = news.posted_by
`

export async function getAllNews() {
  const result = await pool.query(`${selectNews} ORDER BY news.created_at DESC, news.id DESC`)
  return result.rows
}

export async function getNewsById(id) {
  const result = await pool.query(`${selectNews} WHERE news.id = $1`, [id])
  return result.rows[0]
}

export async function createNewsArticle({ title, body, sourceUrl, postedBy }) {
  const result = await pool.query(
    `INSERT INTO news (title, body, source_url, posted_by)
     VALUES ($1, $2, $3, $4)
     RETURNING id, title, body, source_url AS "sourceUrl",
       posted_by AS "postedBy", created_at AS "createdAt"`,
    [title, body, sourceUrl, postedBy]
  )
  return result.rows[0]
}
