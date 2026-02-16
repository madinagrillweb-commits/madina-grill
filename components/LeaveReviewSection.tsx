import { RESTAURANT } from '@/lib/constants';

export default function LeaveReviewSection() {
  return (
    <section className="review-section" id="review">
      <div className="review-section-inner">
        <h3 className="contact-reviews-title">Leave a review</h3>
        <p className="contact-reviews-stats">★ 4.5 stars · 1200+ reviews</p>
        <p className="contact-reviews-intro">Enjoyed your visit? Your feedback helps others discover us.</p>
        <div className="contact-reviews-buttons">
          <a
            href={RESTAURANT.reviews.google}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-review-btn contact-review-google"
          >
            <span className="contact-review-icon" aria-hidden>★</span>
            Google review
          </a>
          <a
            href={RESTAURANT.reviews.tripadvisor}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-review-btn contact-review-tripadvisor"
          >
            <span className="contact-review-icon" aria-hidden>★</span>
            TripAdvisor review
          </a>
        </div>
      </div>
    </section>
  );
}
