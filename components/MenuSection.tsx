'use client';

import { useState, useEffect } from 'react';

const MENUS = [
  {
    id: 'dine-in',
    label: 'Dine-in menu',
    description: 'Our in-restaurant offering for table service — refreshed for 2026.',
    path: '/dine-in-menu-2026.pdf',
  },
  {
    id: 'drinks-desserts',
    label: 'Drinks & desserts',
    description: 'Beverages, shakes, and sweet treats to complement your meal.',
    path: '/drinks-desserts-menu.pdf',
  },
  {
    id: 'takeaway',
    label: 'Takeaway menu',
    description: 'Grills, burgers, biryanis, and more — available for collection.',
    path: '/menu.pdf',
  },
] as const;

function pdfViewUrl(path: string) {
  return `${path}#toolbar=0&navpanes=0&view=FitH`;
}

function ExpandIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

export default function MenuSection() {
  const [expanded, setExpanded] = useState<{ path: string; label: string } | null>(null);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  return (
    <section className="menu-section" id="menu">
      <div className="menu-inner">
        <h2 className="section-title">Our Menus</h2>
        <p className="menu-intro">
          Whether you are dining with us or ordering to go, you will find the same quality across our kitchen and bar. Menus are listed in order: dine-in, drinks &amp; desserts, then takeaway. Preview each PDF below, expand for a clearer view, or open in a new tab to save or print.
        </p>

        {MENUS.map(({ id, label, description, path }) => (
          <div key={id} className="menu-block">
            <div className="menu-block-header">
              <h3 className="menu-block-title">{label}</h3>
              <a
                href={path}
                target="_blank"
                rel="noopener noreferrer"
                className="menu-open-pdf"
              >
                Open or download PDF
              </a>
            </div>
            <p className="menu-block-lede">{description}</p>
            <p className="menu-android-hint">
              If the preview does not load on your device, use the link above to open or download the PDF.
            </p>
            <div className="menu-embed-wrap">
              <button
                type="button"
                className="menu-embed-expand"
                onClick={() => setExpanded({ path, label })}
                aria-label={`Expand ${label}`}
                title="Expand"
              >
                <ExpandIcon />
              </button>
              <div className="menu-embed">
                <iframe
                  src={pdfViewUrl(path)}
                  title={label}
                  className="menu-iframe"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {expanded && (
        <div
          className="menu-pdf-fullscreen"
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${expanded.label}`}
        >
          <div className="menu-pdf-fullscreen-header">
            <span className="menu-pdf-fullscreen-title">{expanded.label}</span>
            <button
              type="button"
              className="menu-pdf-fullscreen-close"
              onClick={() => setExpanded(null)}
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="menu-pdf-fullscreen-embed">
            <iframe
              src={pdfViewUrl(expanded.path)}
              title={expanded.label}
              className="menu-pdf-fullscreen-iframe"
            />
          </div>
        </div>
      )}
    </section>
  );
}
