const path = require('path')
const fs = require('fs');
const User = require('../models/user');
const { createTokenForUser } = require('../services/authentication');
const sendEmail = require('../services/sendMail');
const otpEmailTemplate = require('../templates/otpEmail');


async function handleViewProfile(req, res){
  try{
    if(!req.user){
      return res.redirect('/user/signin');
    }
    const user = await User.findById(req.user._id);
    if(!user){
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    res.render('profile', {
      user
    });
  } catch(err) {}
}

async function handleChangeProfileImage(req, res){
  try{
  if(!req.user) return res.redirect('/user/signin');
  if(!req.file) return res.redirect('/user/profile');

  const user = await User.findById(req.user._id);
  if(!user){
    return res.status(404).render('404', {
      user: req.user,
      error: 'User not found'
    });
  }

  if(user.profileImageURL && user.profileImageURL !== '/images/defaultPFP.png'){
    const oldImagePath = path.join(
      __dirname, 
      '..',
      'public',
      user.profileImageURL
    );

    if(fs.existsSync(oldImagePath)){
      fs.unlinkSync(oldImagePath);
    }
  }
  user.profileImageURL = `/images/${req.file.filename}`;
  await user.save();

  return res.redirect('/user/profile');
} catch(err){
  return res.status(500).render('404', {
    user: req.user,
    error: "Failed to update profile image"
  });
}
  

}

async function handleUserSignUp(req, res) {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    return res.render('signup', {
      error: 'All fields are required',
    });
  }

  try {
    const user = await User.create({ fullName, email, password });

    const token = createTokenForUser({
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    });

    return res
      .cookie('authToken', token, {
        httpOnly: true,
      })
      .redirect('/');
  } catch (err) {
    console.error(err);

    if (err.code === 11000) {
      return res.render('signup', {
        error: 'Email already registered',
      });
    }

    return res.render('signup', {
      error: 'Something went wrong. Please try again.',
    });
  }
}

async function handleUserSignIn(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.render('signin', {
      error: 'All fields are required',
    });
  }

  try {
    const user = await User.matchPassword(email, password);
    const token = createTokenForUser(user);

    return res
      .cookie('authToken', token, {
        httpOnly: true,
      })
      .redirect('/');
  } catch (err) {
    return res.render('signin', {
      error: 'Incorrect email or password',
    });
  }
}

function handleUserLogout(req, res) {
  return res.clearCookie('authToken').redirect('/');
}

const otpStore = new Map();

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function handleSendOtp(req, res) {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.redirect('/user/forgot-password?error=Email not registered');
  }

  const otp = generateOTP();

  otpStore.set(email, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000,
  });

  await sendEmail(
    email,
    'Your OTP for Blogify',
    otpEmailTemplate(otp)
  );

  return res.redirect(
    `/user/forgot-password?step=otp&email=${encodeURIComponent(email)}`
  );
}



async function handleVerifyOtp(req, res) {
  const { email, otp } = req.body;

  const data = otpStore.get(email);

  if (!data || data.otp !== otp) {
    return res.redirect(
      `/user/forgot-password?step=otp&email=${email}&error=Invalid OTP`
    );
  }

  if (Date.now() > data.expiresAt) {
    otpStore.delete(email);
    return res.redirect('/user/forgot-password?error=OTP expired');
  }

  otpStore.delete(email);

  return res.redirect(
    `/user/forgot-password?step=reset&email=${encodeURIComponent(email)}`
  );
}

async function handleResetPassword(req, res) {
  const { email, password } = req.body;

  if (!password || password.length < 4) {
    return res.redirect(
      `/user/forgot-password?step=reset&email=${email}&error=Password too short`
    );
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.redirect('/user/forgot-password');
  }

  user.password = password; 
  await user.save();

  return res.redirect('/user/signin');
}


module.exports = {
  handleUserSignUp,
  handleUserSignIn,
  handleUserLogout,
  handleViewProfile,
  handleChangeProfileImage,
  handleSendOtp,
  handleVerifyOtp,
  handleResetPassword,
};
