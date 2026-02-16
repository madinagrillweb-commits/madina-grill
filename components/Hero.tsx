'use client';

import { RESTAURANT } from '@/lib/constants';

function scrollTo(id: string) {
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
}

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="hero-logo-wrap">
          <img src="/logo.png" alt="" className="hero-logo" />
        </div>
        <p className="hero-tagline">Halal fusion grill · Takeaway & delivery</p>
        <h1 className="hero-title">{RESTAURANT.name}</h1>
        <p className="hero-original">The only original</p>
        <p className="hero-sub">Grill, burgers, steaks, wings, biryani&apos;s</p>
        <p className="hero-branch">One branch only · {RESTAURANT.address}</p>
        <div className="hero-quick-actions">
          <a href="#menu" className="hero-quick-btn hero-quick-btn-primary" onClick={scrollTo('menu')}>
            View Menu
          </a>
          <a href="#offers" className="hero-quick-btn hero-quick-btn-secondary" onClick={scrollTo('offers')}>
            View Offers
          </a>
        </div>
        <div className="hero-catering">
          <p className="hero-catering-text">
            We offer an excellent outside catering service for almost any occasion, including at short notice. Capacity 130+.
          </p>
          <p className="hero-catering-cta">
            For all inquiries, orders and bookings:{' '}
            <a href={`tel:${RESTAURANT.phone.replace(/\s/g, '')}`}>{RESTAURANT.phone}</a>
            {' · '}
            <a href={`tel:${RESTAURANT.phoneSecondary.replace(/\s/g, '')}`}>{RESTAURANT.phoneSecondary}</a>
          </p>
        </div>
        <div className="hero-scroll">
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </div>
    </header>
  );
}
