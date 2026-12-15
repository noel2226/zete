import {
  getAllPosts,
  createPost,
  getCommentsByPostId,
  createComment,
} from '../models/communityModel.js'

// Handle requests to retrieve all community posts
export async function getPosts(req, res) {
  try {
    const posts = await getAllPosts()

    res.status(200).json({
      status: 'success',
      results: posts.length,
      data: posts,
    })
  } catch (error) {
    console.error('Error fetching community posts:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to retrieve community posts.',
    })
  }
}

// Handle requests to create a community post

export async function addPost(req, res) {
  try {
    const { category, title, content } = req.body

    // Get the user ID from the verified JWT token
    const userId = req.user.id

    if (!category || !title?.trim() || !content?.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Category, title, and content are required.',
      })
    }

    const newPost = await createPost({
      userId,
      category,
      title: title.trim(),
      content: content.trim(),
    })

    res.status(201).json({
      status: 'success',
      message: 'Post created successfully.',
      data: newPost,
    })
  } catch (error) {
    console.error('Error creating community post:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to create community post.',
    })
  }
}


// Handle requests to retrieve comments for a post
export async function getComments(req, res) {
  try {
    const { postId } = req.params

    const comments = await getCommentsByPostId(postId)

    res.status(200).json({
      status: 'success',
      results: comments.length,
      data: comments,
    })
  } catch (error) {
    console.error('Error fetching comments:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to retrieve comments.',
    })
  }
}

// Handle requests to create a comment

export async function addComment(req, res) {
  try {
    const { postId } = req.params
    const { content } = req.body

    // Get the user ID from the verified JWT token
    const userId = req.user.id

    if (!content?.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Comment content is required.',
      })
    }

    const newComment = await createComment({
      postId,
      userId,
      content: content.trim(),
    })

    res.status(201).json({
      status: 'success',
      message: 'Comment created successfully.',
      data: newComment,
    })
  } catch (error) {
    console.error('Error creating comment:', error.message)

    res.status(500).json({
      status: 'error',
      message: 'Unable to create comment.',
    })
  }
}
