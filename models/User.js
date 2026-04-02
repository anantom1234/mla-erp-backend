const mongoose = require('mongoose');
module.exports = mongoose.model('User',{
  name:String,
  mobile:String,
  password:String,
  role:String
});