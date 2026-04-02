const express = require('express');
const Complaint = require('../models/Complaint');
const router = express.Router();

router.get('/analytics', async (req,res)=>{
  const data = await Complaint.find();
  const villageCount = {};
  data.forEach(c=>{ villageCount[c.village]=(villageCount[c.village]||0)+1; });
  res.json(villageCount);
});

module.exports = router;