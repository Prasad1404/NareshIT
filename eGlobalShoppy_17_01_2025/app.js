var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var empDetailsRouter = require("./routes/getEmployeeDetails");
var validationRouter = require("./routes/validateUserCredentials");
var newUserSignupRouter = require("./routes/newUserSignup");
var productDetailsRouter = require("./routes/getProductDetails");
var userCommentsRouter = require("./routes/addUserComments");
var checkUserSession = require("./routes/checkValidSession");
var termiateSession = require("./routes/sessionTerminate");
var inserNewProduct = require("./routes/addNewProduct");


var app = express();

app.use(session({
  secret: 's;alkdaj;lskdfja;sldkfja;sldk',
  // resave: false,
  // saveUninitialized: true,
  cookie: { maxAge: 60000}
}));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use("/get/employeedetails", empDetailsRouter);
app.use("/validate/credentials", validationRouter);
app.use("/get/productDetails", productDetailsRouter)
app.use("/new/userSignup", newUserSignupRouter);
app.use("/add/userComment", userCommentsRouter);
app.use("/session/checkUserSession", checkUserSession);
app.use("/terminate/session", termiateSession);
app.use("/add/newProduct", inserNewProduct);
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

app.listen(8081, () => {
  console.log("server is listing at 8081");
})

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
