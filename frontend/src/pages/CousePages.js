import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import "../coursepage.css";

function CoursePage() {
  const { slug } = useParams();

  const [course, setCourse] = useState(null);
  const [openSection, setOpenSection] = useState(null);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [completed, setCompleted] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const videoRef = useRef(null);

  /* 🔥 DATA WITH CONTENT */
  const allCourses = {
    python: {
      title: "Python Basics",
      sections: [
        {
          id: "intro",
          title: "Introduction",
          videos: [
            {
              id: 1,
              title: "What is Python",
              duration: "120s",
              url: "/videos/python1.mp4",
              content: `
<h1>What is Python?</h1>
<p>Python is a popular programming language created by Guido van Rossum.</p>

<p><strong>Used for:</strong></p>
<ul>
<li>Web development</li>
<li>Automation</li>
<li>Data science</li>
</ul>

<h2>Why Python?</h2>
<ul>
<li>Easy syntax</li>
<li>Works on all platforms</li>
<li>Fast development</li>
</ul>
              `
            }
          ]
        }
      ]
    },

    java: {
      title: "Java Basics",
      sections: [
        {
          id: "intro",
          title: "Introduction",
          videos: [] // empty case
        }
      ]
    }
  };

  /* 🔥 LOAD COURSE */
  useEffect(() => {
    const selected = allCourses[slug];

    setCourse(selected || null);
    setCurrentVideo(0);
    setCompleted([]);
    setBookmarks([]);
    setLoading(true);
    setVideoError(false);

    if (selected?.sections?.length > 0) {
      setOpenSection(selected.sections[0].id);
    }
  }, [slug]);

  if (!course) {
    return <h2 style={{ padding: "20px" }}>Course not found</h2>;
  }

  const activeSection =
    course.sections.find(s => s.id === openSection) || {};

  const videos = activeSection.videos || [];
  const current = videos[currentVideo] || null;

  /* 🔥 COMPLETE VIDEO */
  const handleComplete = () => {
    if (!completed.includes(currentVideo)) {
      setCompleted(prev => [...prev, currentVideo]);
    }

    if (videoRef.current) {
      videoRef.current.pause(); // stop reload error
    }
  };

  /* 🔥 NEXT */
  const handleNext = () => {
    if (
      completed.includes(currentVideo) &&
      currentVideo < videos.length - 1
    ) {
      setCurrentVideo(currentVideo + 1);
      setLoading(true);
      setVideoError(false);
    }
  };

  /* 🔥 BOOKMARK */
  const toggleBookmark = (i) => {
    if (bookmarks.includes(i)) {
      setBookmarks(bookmarks.filter(x => x !== i));
    } else {
      setBookmarks([...bookmarks, i]);
    }
  };

  /* 🔥 PROGRESS */
  const progressPercent =
    videos.length === 0
      ? 0
      : (completed.length / videos.length) * 100;

  return (
    <div className="course-container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>{course.title}</h2>

        {course.sections.map(section => (
          <div key={section.id}>
            <div
              className="section-title"
              onClick={() =>
                setOpenSection(openSection === section.id ? null : section.id)
              }
            >
              {section.title}
            </div>

            {openSection === section.id && (
              <ul>
                {section.videos.length === 0 ? (
                  <li style={{ color: "#aaa" }}>No videos available</li>
                ) : (
                  section.videos.map((v, i) => (
                    <li
                      key={v.id}
                      className={i === currentVideo ? "active-video" : ""}
                      onClick={() => {
                        setCurrentVideo(i);
                        setLoading(true);
                        setVideoError(false);
                      }}
                    >
                      {v.title} ({v.duration})

                      <span
                        className="bookmark"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(i);
                        }}
                      >
                        {bookmarks.includes(i) ? "⭐" : "☆"}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* RIGHT SIDE */}
      <div className="video-section">

        <h2>{course.title}</h2>

        {/* PROGRESS BAR */}
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>

        {/* CHAKRA */}
        <div className="chakra-progress">
          <div className="chakra-circle">
            <span>{Math.round(progressPercent)}%</span>
          </div>
        </div>

        {/* VIDEO */}
        <div className="video-wrapper">

          {videos.length === 0 ? (
            <h3>No videos available in {course.title}</h3>

          ) : videoError ? (
            <h3 style={{ color: "red" }}>
              ⚠️ Video failed to load
            </h3>

          ) : current?.url ? (
            <>
              <video
                ref={videoRef}
                key={current.url}  // 🔥 FIX ERROR
                controls
                onLoadStart={() => setLoading(true)}
                onCanPlay={() => setLoading(false)}
                onPlaying={() => setLoading(false)}
                onEnded={handleComplete}
                onError={() => {
                  setVideoError(true);
                  setLoading(false);
                }}
              >
                <source src={current.url} type="video/mp4" />
              </video>

              {loading && (
                <div className="loader-overlay">
                  <img
                    src="/chakra.png"
                    alt="chakra"
                    className="chakra-loader"
                  />
                </div>
              )}
            </>
          ) : (
            <h3 style={{ color: "red" }}>⚠️ Invalid video</h3>
          )}
        </div>

        {/* NEXT BUTTON */}
        {videos.length > 0 && (
          <button
            onClick={handleNext}
            disabled={
              !completed.includes(currentVideo) ||
              currentVideo === videos.length - 1
            }
          >
            {currentVideo === videos.length - 1
              ? "Completed ✅"
              : "Next →"}
          </button>
        )}

        {/* 🎯 CONTENT SECTION */}
        {current?.content && (
          <div
            className="content-box"
            dangerouslySetInnerHTML={{ __html: current.content }}
          />
        )}

      </div>
    </div>
  );
}

export default CoursePage;