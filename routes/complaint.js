const express = require('express');
const Complaint = require('../models/Complaint');
const router = express.Router();

module.exports = (io) => {
  router.post('/complaint', async (req,res)=>{
    const c = new Complaint(req.body);
    await c.save();
    io.emit('newComplaint', c);
    res.json({success:true});
  });

  router.get('/complaints', async (req,res)=>{
    res.json(await Complaint.find());
  });

  return router;
};