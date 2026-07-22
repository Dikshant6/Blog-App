const { Router } = require('express');
const upload = require('../middlewares/upload');
const blogsController = require('../controllers/blog.controller');

const router = Router();

router.get('/add-new', (req, res)=>{
    return res.render('addBlog', {
        user: req.user,
    });
});


router.get('/:blogId', blogsController.handleShowBlogById);
router.post("/", upload.single('coverImage'), blogsController.handleAddBlog);
router.post('/comment/:blogId', blogsController.handleAddCommentInBlog);

module.exports = router;