import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  const courseImages = {
    python: "/python.jpg",
    java: "/java.png"
  };

  useEffect(() => {
    axios.get('http://localhost:5000/course/all')
      .then(res => setCourses(res.data));
  }, []);

  return (
    <div className="home">

      {/* Navbar */}
      <div className="navbar">
        <img src="/chakra.png" alt="logo" className="logo" />
        <h2>Chakra Vyuha</h2>
      </div>

      {/* 🔥 HERO OVERLAY */}
      <div className="hero">
        <img src="/hero.jpeg" alt="hero" />

        <div className="hero-text">
          <h1>Enter the Chakra Vyuha of Knowledge</h1>
          <p>
            Like warriors breaking layers of strategy,
            master skills step by step until excellence.
          </p>
        </div>
      </div>

      {/* About */}
      <div className="about">
        <h2>What is Chakra Vyuha?</h2>
        <p>
          Chakra Vyuha is a powerful formation from Mahabharata.
          In this platform, it represents structured learning —
          progressing layer by layer toward mastery.
        </p>
      </div>

      {/* Layers */}
      <div className="layers">
        <h2>Learning Path</h2>
        <div className="layer-grid">
          <div className="layer-card">🟢 Beginner</div>
          <div className="layer-card">🟡 Intermediate</div>
          <div className="layer-card">🔴 Advanced</div>
        </div>
      </div>

      {/* Courses */}
      <div className="courses">
        <h2>Courses</h2>

        <div className="course-grid">
          {courses.map(c => (
            <div
              key={c.slug}
              className="course-card"
              onClick={() => navigate(`/course/${c.slug}`)}
            >
              <img
                src={courseImages[c.slug] || "/default.jpg"}
                alt={c.title}
              />

              <div className="course-info">
                <h3>{c.title}</h3>
                <p>Break the layer →</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="cta">
        <div className="cta-img">
          <img src="/war.png" alt="war" />
        </div>

        <div className="cta-text">
          <h2>Start Your Journey Today ⚔️</h2>
          <p>Enter the battlefield of knowledge and conquer skills</p>

          <button onClick={() => navigate('/course/python')}>
            Begin Now →
          </button>
        </div>
      </div>

    </div>
  );
}

export default Home;