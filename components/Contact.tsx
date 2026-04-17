'use client';

import { useEffect, useState } from 'react';
import { getStoredAddress } from '@/lib/store';
import { RESTAURANT } from '@/lib/constants';

export default function Contact() {
  const [address, setAddress] = useState<string>(RESTAURANT.address);

  useEffect(() => {
    setAddress(getStoredAddress());
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <h2 className="section-title">Visit Us</h2>
        <p className="contact-one-branch">We have one branch only. Visit us at the address below.</p>
        <div className="contact-grid">
          <div className="contact-card contact-card-phone">
            <span className="contact-icon" aria-hidden>📞</span>
            <span className="contact-label">Phone</span>
            <span className="contact-value contact-value-phones">
              <a href={`tel:${RESTAURANT.phone.replace(/\s/g, '')}`}>{RESTAURANT.phone}</a>
              <br />
              <a href={`tel:${RESTAURANT.phoneSecondary.replace(/\s/g, '')}`}>{RESTAURANT.phoneSecondary}</a>
            </span>
          </div>
          <div className="contact-card contact-card-address">
            <span className="contact-icon" aria-hidden>📍</span>
            <span className="contact-label">Address</span>
            <span className="contact-value">{address}</span>
          </div>
        </div>
        <div className="contact-extra">
          <div className="contact-hours">
            <h3 className="contact-hours-title">Opening hours</h3>
            <ul className="contact-hours-list">
              {RESTAURANT.hours.map(({ day, hours }) => (
                <li key={day}>
                  <span className="contact-hours-day">{day}</span>
                  <span className="contact-hours-time">{hours}</span>
                </li>
              ))}
            </ul>
            <div className="contact-ramadan">
              <h3 className="contact-ramadan-title">Ramadan times</h3>
              <p className="contact-ramadan-hours">2pm–11pm Mon–Sun</p>
              <p className="contact-ramadan-note">We advise pre-booking and pre-ordering during this period.</p>
            </div>
          </div>
          <div className="contact-meta">
            <div className="contact-services">
              <span className="contact-meta-label">Service options</span>
              <p>{RESTAURANT.services.join(' · ')}</p>
            </div>
            <div className="contact-price">
              <span className="contact-meta-label">Price per person</span>
              <p>{RESTAURANT.priceRange}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
