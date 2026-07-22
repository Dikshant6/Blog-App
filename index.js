const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');

const routes = require('./routes/index');
const connectDB = require('./connection');
const { checkForAuthCookie } = require('./middlewares/authentication');


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();
app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));

app.use(express.urlencoded( {extended: true }));
app.use(express.static(path.resolve('./public')));
app.use(cookieParser());
app.use(express.json());
app.use(checkForAuthCookie('authToken'))

app.use('/', routes);

app.use((req, res, next) => {
  const error = new Error('Page not found');
  error.statusCode = 404;
  next(error);
});

app.use((err, req, res, next) => {

  res.status(err.statusCode || 500).render('404', {
    user: req.user,
    message:
      err.statusCode === 404
        ? 'Page not found'
        : 'Something went wrong',
  });
});


app.listen(PORT, ()=>{
    console.log(`Server Started at: ${PORT}`);
})
