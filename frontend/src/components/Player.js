import React, { useRef, useEffect } from 'react';

function Player({ video, onComplete }) {
  const ref = useRef();

  // Resume video
  useEffect(() => {
    const savedTime = localStorage.getItem(video.url);
    if (savedTime && ref.current) {
      ref.current.currentTime = parseFloat(savedTime);
    }
  }, [video]);

  // Save progress
  const handleTimeUpdate = () => {
    const v = ref.current;

    localStorage.setItem(video.url, v.currentTime);

    if (v.currentTime >= v.duration - 1) {
      localStorage.setItem(video.url + "_done", "true");
      onComplete();
    }
  };

  return (
    <video
      ref={ref}
      controls
      onTimeUpdate={handleTimeUpdate}
      width="100%"
    >
      <source src={video.url} type="video/mp4" />
    </video>
  );
}

export default Player;