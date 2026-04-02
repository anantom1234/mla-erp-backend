const mongoose = require('mongoose');
module.exports = mongoose.model('Complaint',{
  name:String,
  mobile:String,
  village:String,
  issue:String,
  lat:Number,
  lng:Number,
  status:{type:String, default:'Pending'},
  createdAt:{type:Date, default:Date.now}
});