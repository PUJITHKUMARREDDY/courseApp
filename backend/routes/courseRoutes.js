const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// Get all courses
router.get('/all', async (req, res) => {
  const courses = await Course.find({}, "title slug");
  res.json(courses);
});

// Get course by slug
router.get('/:slug', async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug });
  res.json(course);
});

// Seed data
router.get('/seed/data', async (req, res) => {
  await Course.deleteMany();

  await Course.insertMany([
    {
      title: "Python Basics",
      slug: "python",
      sections: [
        {
          title: "Introduction",
          videos: [
            {
              title: "What is Python",
              url: "http://localhost:5000/uploads/v1.mp4",
              duration: 120
            },
            {
              title: "Installation",
              url: "http://localhost:5000/uploads/v2.mp4",
              duration: 180
            }
          ]
        }
      ]
    },
    {
      title: "Java Basics",
      slug: "java",
      sections: [
        {
          title: "Introduction",
          videos: [
            {
              title: "What is Java",
              url: "http://localhost:5000/uploads/v3.mp4",
              duration: 150
            }
          ]
        }
      ]
    }
  ]);

  res.send("Seeded Successfully");
});

module.exports = router;