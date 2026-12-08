var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const cors = require('cors');
const sessionsRouter = require('./routes/sessions');
const authRouter = require('./routes/auth');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

/* Load environment variables from the .env file */
require('dotenv').config();
// Prevent startup without an authentication secret
if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured.');
}

/* Import Mongoose to connect to MongoDB */
const mongoose = require('mongoose');

/* Connect StudyCircle to the MongoDB Atlas database */
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    // Connection was successful
    console.log('MongoDB Atlas connected successfully!');
  })
  .catch((err) => {
    // Display an error if the connection fails
    console.error('MongoDB connection failed:', err.message);
  });


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
// Allow local and deployed Angular applications
app.use(cors({
    origin: [
        'http://localhost:4200',
        process.env.FRONTEND_URL
    ].filter(Boolean)
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/sessions', sessionsRouter);
app.use('/api/auth', authRouter);
app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
