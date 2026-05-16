import React, { useState } from 'react';

function Sidebar({ course, setVideo, currentVideo }) {
  const [openIndex, setOpenIndex] = useState(0); // first section open

  return (
    <div className="sidebar">
      <h2>{course.title}</h2>

      {course.sections.map((sec, i) => (
        <div key={i}>

          {/* Section Title */}
          <h3 onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            {sec.title}
          </h3>

          {/* Videos List */}
          {openIndex === i && (
            <ul>
              {sec.videos.map((vid, j) => {
                const isActive = currentVideo?.url === vid.url;
                const isDone = localStorage.getItem(vid.url + "_done");

                return (
                  <li
                    key={j}
                    onClick={() => setVideo(vid)}
                    style={{
                      background: isActive ? "#333" : "transparent",
                      color: isActive ? "#00ffcc" : "white",
                      padding: "8px",
                      borderRadius: "5px",
                      marginBottom: "5px",
                      cursor: "pointer"
                    }}
                  >
                    {vid.title} ({vid.duration}s)

                    {/* Completed Tick */}
                    {isDone && (
                      <span style={{ color: "lightgreen", marginLeft: "8px" }}>
                        ✔
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

        </div>
      ))}
    </div>
  );
}

export default Sidebar;