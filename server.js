require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const complaintRoutes = require('./routes/complaint');
const mediaRoutes = require('./routes/media');
const analyticsRoutes = require('./routes/analytics');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(rateLimit({ windowMs: 15*60*1000, max: 100 }));

mongoose.connect(process.env.MONGO_URI).then(()=>console.log('DB Connected'));

app.use('/api', authRoutes);
app.use('/api', complaintRoutes(io));
app.use('/api', mediaRoutes);
app.use('/api', analyticsRoutes);

app.get('/', (req,res)=>res.send('MLA ERP API Running'));

server.listen(5000, ()=>console.log('Server running on 5000'));