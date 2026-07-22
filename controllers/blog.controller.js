const Blog = require('../models/blog');
const Comment = require('../models/comment');

async function handleAddBlog(req, res) {
  if (!req.user) return res.redirect('/user/signin');

  const { title, body } = req.body;
  if (!title || !body) {
    return res.render('addBlog', {
      error: 'Title and content are required',
      user: req.user,
    });
  }

  try {
    const blog = await Blog.create({
      title,
      body,
      createdBy: req.user._id,
      coverImageURL: req.file
        ? `/uploads/${req.file.filename}`
        : undefined,
    });

    return res.redirect(`/blog/${blog._id}`);
  } catch (err) {
    console.error(err);
    return res.render('addBlog', {
      error: 'Failed to create blog',
      user: req.user,
    });
  }
}

async function handleShowBlogById(req, res) {
  const { blogId } = req.params;

  const blog = await Blog.findById(blogId)
    .populate('createdBy', 'fullName profileImageURL');

  if (!blog) {
    return res.status(404).render('404', { user: req.user });
  }

  const comments = await Comment.find({ blogId })
    .populate('createdBy', 'fullName profileImageURL')
    .sort({ createdAt: -1 });

  return res.render('blog', {
    user: req.user,
    blog,
    comments,
  });
}

async function handleAddCommentInBlog(req, res) {
  if (!req.user) return res.redirect('/user/signin');

  await Comment.create({
    content: req.body.content,
    blogId: req.params.blogId,
    createdBy: req.user._id,
  });

  return res.redirect(`/blog/${req.params.blogId}`);
}



module.exports = {
  handleAddBlog,
  handleShowBlogById,
  handleAddCommentInBlog,
};
