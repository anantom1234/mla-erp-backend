const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.post('/register', async (req,res)=>{
  const hash = await bcrypt.hash(req.body.password,10);
  const user = new User({...req.body, password: hash});
  await user.save();
  res.json({success:true});
});

router.post('/login', async (req,res)=>{
  const user = await User.findOne({mobile:req.body.mobile});
  if(!user || !(await bcrypt.compare(req.body.password,user.password))) return res.sendStatus(401);
  const token = jwt.sign({id:user._id, role:user.role}, process.env.JWT_SECRET);
  res.json({token});
});

module.exports = router;