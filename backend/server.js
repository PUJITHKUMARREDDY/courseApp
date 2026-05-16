const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const courseRoutes = require('./routes/courseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/courseDB')
  .then(() => console.log("MongoDB Connected"));

// serve videos
app.use('/uploads', express.static('uploads'));

// routes
app.use('/course', courseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});