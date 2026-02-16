'use client';

import { useState } from 'react';

const OFFERS = [
  { img: '/offers/1.png', title: 'Lunch Time Offer 1', desc: 'Chicken Tikka Rice Box & Salads — £6.50 only. 12PM–3PM. Add a can of drink for 50p.' },
  { img: '/offers/2.png', title: 'Lunch Time Offer 2', desc: 'Chicken Tikka Roll & Salads — £6.50 only. 12PM–3PM. Add a can of drink for 50p.' },
  { img: '/offers/3.png', title: 'Lunch Time Offers', desc: 'Two great lunch deals. Rice box or roll with salads. Limited time.' },
  { img: '/offers/4.png', title: 'Signature Sweets', desc: 'Try our signature sweets, crafted for you.' },
  { img: '/offers/5.png', title: 'Smokey Black Angus Brisket', desc: 'NEW — Tender brisket with fries & salad. Halal.' },
  { img: '/offers/6.png', title: 'Karak Chai & Masala Coffee', desc: 'Our new variety of Karak Chai & Masala Coffee.' },
];

export default function OffersSection() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section className="offers-section" id="offers">
      <div className="offers-inner">
        <h2 className="section-title">Offers</h2>
        <p className="offers-intro">Lunch deals, new dishes and drinks. Limited time only.</p>
        <div className="offers-grid">
          {OFFERS.map((offer) => (
            <article key={offer.img} className="offer-card">
              <button
                type="button"
                className="offer-card-image offer-card-image-btn"
                onClick={() => setLightbox(offer.img)}
                aria-label={`View ${offer.title}`}
              >
                <img src={offer.img} alt="" loading="lazy" />
              </button>
              <div className="offer-card-content">
                <h3 className="offer-card-title">{offer.title}</h3>
                <p className="offer-card-desc">{offer.desc}</p>
              </div>
            </article>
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
