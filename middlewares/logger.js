const myLog = (req, res, next) => {
  console.log(req.body);
  next();
};

module.exports = myLog;
