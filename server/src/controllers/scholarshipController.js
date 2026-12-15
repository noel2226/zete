import {
  getAllScholarships,
  getScholarshipById,
  createScholarship,
} from '../models/scholarshipModel.js'

// Handle requests to retrieve all scholarships
export async function getScholarships(req, res) {
  try {
    const scholarships = await getAllScholarships()

    res.status(200).json({
      status: 'success',
      results: scholarships.length,
      data: scholarships,
    })
  } catch (error) {
    console.error('Error fetching scholarships:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to retrieve scholarships.',
    })
  }
}

// Handle requests to retrieve one scholarship
export async function getScholarship(req, res) {
  try {
    const { id } = req.params

    const scholarship = await getScholarshipById(id)

    if (!scholarship) {
      return res.status(404).json({
        status: 'error',
        message: 'Scholarship not found.',
      })
    }

    res.status(200).json({
      status: 'success',
      data: scholarship,
    })
  } catch (error) {
    console.error('Error fetching scholarship:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to retrieve this scholarship.',
    })
  }
}

// Handle requests to create a new scholarship
export async function addScholarship(req, res) {
  try {
    const {
      title,
      category = 'Scholarship',
      organization,
      description,
      eligibility,
      applicationUrl,
      deadline,
    } = req.body ?? {}

    // Basic required-field validation
    if (!title) {
      return res.status(400).json({
        status: 'error',
        message: 'Title is required.',
      })
    }

    if (category !== 'Scholarship') {
      return res.status(400).json({
        status: 'error',
        message: 'Category must be Scholarship.',
      })
    }

    const scholarship = await createScholarship({
      title,
      category,
      organization,
      description,
      eligibility,
      applicationUrl,
      deadline: deadline || null,
      postedBy: req.user.id,
    })

    res.status(201).json({
      status: 'success',
      message: 'Scholarship created successfully.',
      data: scholarship,
    })
  } catch (error) {
    console.error('Error creating scholarship:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to create this scholarship.',
    })
  }
}
