
import pool from '../config/db.js'

// Get all scholarships from the database
export async function getAllScholarships() {
  const result = await pool.query(`
    SELECT
      scholarships.id,
      scholarships.title,
      scholarships.category,
      scholarships.organization,
      scholarships.description,
      scholarships.eligibility,
      scholarships.application_url AS "applicationUrl",
      scholarships.deadline,
      scholarships.posted_by AS "postedBy",
      users.full_name AS "postedByName",
      scholarships.created_at AS "createdAt"
    FROM scholarships
    LEFT JOIN users
      ON scholarships.posted_by = users.id
    WHERE LOWER(TRIM(CAST(scholarships.category AS text))) = 'scholarship'
    ORDER BY scholarships.created_at DESC
  `)

  return result.rows
}

// Get one scholarship by its ID
export async function getScholarshipById(id) {
  const result = await pool.query(
    `SELECT
      scholarships.id,
      scholarships.title,
      scholarships.category,
      scholarships.organization,
      scholarships.description,
      scholarships.eligibility,
      scholarships.application_url AS "applicationUrl",
      scholarships.deadline,
      scholarships.posted_by AS "postedBy",
      users.full_name AS "postedByName",
      scholarships.created_at AS "createdAt"
    FROM scholarships
    LEFT JOIN users
      ON scholarships.posted_by = users.id
    WHERE scholarships.id = $1
      AND LOWER(TRIM(CAST(scholarships.category AS text))) = 'scholarship'`,
    [id]
  )

  return result.rows[0]
}

// Create a new scholarship in the database
export async function createScholarship(scholarship) {
  const {
    title,
    category,
    organization,
    description,
    eligibility,
    applicationUrl,
    deadline,
    postedBy,
  } = scholarship

  const result = await pool.query(
    `INSERT INTO scholarships (
      title,
      category,
      organization,
      description,
      eligibility,
      application_url,
      deadline,
      posted_by
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING
      id,
      title,
      category,
      organization,
      description,
      eligibility,
      application_url AS "applicationUrl",
      deadline,
      posted_by AS "postedBy",
      created_at AS "createdAt"`,
    [
      title,
      category,
      organization,
      description,
      eligibility,
      applicationUrl,
      deadline,
      postedBy,
    ]
  )

  return result.rows[0]
}
