'use client';

import { useState, useEffect } from 'react';

export default function Gallery() {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((list: string[]) => setImages(list))
      .catch(() => setImages([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="gallery" id="gallery">
        <div className="gallery-inner">
          <h2 className="section-title">Photos</h2>
          <div className="gallery-loading">Loading photos…</div>
        </div>
      </section>
    );
  }

  if (images.length === 0) {
    return (
      <section className="gallery" id="gallery">
        <div className="gallery-inner">
          <h2 className="section-title">Photos</h2>
          <div className="gallery-empty">
            <p>Add images to the <code>public/gallery</code> folder (e.g. <code>1.jpg</code>, <code>2.png</code>) and they’ll appear here.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gallery" id="gallery">
      <div className="gallery-inner">
        <h2 className="section-title">Photos</h2>
        <p className="gallery-intro">A glimpse of our food and atmosphere.</p>
        <div className="gallery-grid">
          {images.map((src) => (
            <button
              key={src}
              type="button"
              className="gallery-item"
              onClick={() => setLightbox(src)}
            >
              <img src={src} alt="" className="gallery-img" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {lightbox && (
        <div
          className="gallery-lightbox"
          onClick={() => setLightbox(null)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Escape' && setLightbox(null)}
          aria-label="Close"
        >
          <img src={lightbox} alt="" />
        </div>
      )}
    </section>
  );
}
