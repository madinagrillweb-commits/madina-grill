'use client';

import { useState, useEffect } from 'react';
import OffersSection from './OffersSection';

// Tuesday 18 March 2026 – offers turn on this day (local time) and stay on forever
const REVEAL_DATE = new Date(2026, 2, 18); // month 2 = March (0-indexed)

export default function OffersSectionWithTimer() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(new Date() >= REVEAL_DATE);
  }, []);

  // Keep a hidden anchor so "View Offers" / #offers still scrolls to the right place on Android & iPhone
  if (!revealed) {
    return <section id="offers" aria-hidden="true" style={{ height: 0, overflow: 'hidden', margin: 0, padding: 0, border: 'none' }} />;
  }

  return <OffersSection />;
}
