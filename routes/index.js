const { Router } = require('express');
const userRoute = require('./user');
const blogRoute = require('./blog');
const Blog = require('../models/blog');

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const allBlogs = await Blog.find({}).sort({ createdAt: -1 });
    res.render('home', {
      user: req.user,
      blogs: allBlogs,
    });
  } catch (err) {
    next(err);
  }
});

router.use('/user', userRoute);
router.use('/blog', blogRoute);

module.exports = router;
