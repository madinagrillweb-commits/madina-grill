'use client';

import { useState, useEffect } from 'react';

export default function VideoSection() {
  const [videos, setVideos] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/videos')
      .then((res) => res.json())
      .then((list: string[]) => setVideos(list))
      .catch(() => setVideos([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="video-section" id="videos">
        <div className="video-inner">
          <h2 className="section-title">Videos</h2>
          <div className="video-loading">Loading videos…</div>
        </div>
      </section>
    );
  }

  if (videos.length === 0) {
    return (
      <section className="video-section" id="videos">
        <div className="video-inner">
          <h2 className="section-title">Videos</h2>
          <div className="video-empty">
            <p>Add video files to the <code>public/videos</code> folder (e.g. <code>1.mp4</code>, <code>2.webm</code>) and they’ll appear here.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="video-section" id="videos">
      <div className="video-inner">
        <h2 className="section-title">Videos</h2>
        <p className="video-intro">Watch our story and dishes.</p>
        <div className="video-grid">
          {videos.map((src) => (
            <div key={src} className="video-card">
              <video
                src={src}
                playsInline
                autoPlay
                muted
                loop
                preload="metadata"
                className="video-player"
                poster=""
              >
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
