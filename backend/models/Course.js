const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: String,
  url: String,
  duration: Number
});

const sectionSchema = new mongoose.Schema({
  title: String,
  videos: [videoSchema]
});

const courseSchema = new mongoose.Schema({
  title: String,
  slug: String,
  sections: [sectionSchema]
});

module.exports = mongoose.model('Course', courseSchema);