const { Router } = require('express');
const upload = require('../middlewares/uploadPFP');
const userController = require('../controllers/user.controller')

const router = Router();

router.get('/signin', (req, res)=>{
    return res.render('signin');
});

router.get('/signup', (req, res)=> {
    return res.render('signup');
});

router.get('/forgot-password', (req, res) => {
  const { email = '', step = null, error = null } = req.query;

  res.render('forgotPassword', {
    email,
    step,
    error,
    success: null,
  });
});



router.get('/profile', userController.handleViewProfile);
router.post('/change-image', upload.single('profileImage'), userController.handleChangeProfileImage);
router.post('/signup', userController.handleUserSignUp);
router.post('/signin', userController.handleUserSignIn);
router.post('/reset-password', userController.handleResetPassword);
router.post('/send-otp', userController.handleSendOtp);
router.post('/verify-otp', userController.handleVerifyOtp);
router.get('/logout', userController.handleUserLogout);


module.exports = router;