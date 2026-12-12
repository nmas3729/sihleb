import { ArrowUpRight, Star } from 'lucide-react'
import { approvedReviews } from '@/lib/reviews'

export function GoogleReviews() {
  return (
    <section className="google-reviews dark-section" aria-labelledby="google-reviews-heading">
      <div className="google-reviews-heading">
        <div>
          <div className="section-kicker">[ GOOGLE REVIEWS ]</div>
          <h2 id="google-reviews-heading">WHAT OUR CLIENTS SAY.</h2>
        </div>
        <p>We value the relationships we build with our clients. Here&apos;s some feedback from people who have worked with us.</p>
      </div>
      <div className="google-review-list">
        {approvedReviews.map(review => (
          <article className="google-review glass-panel" key={review.id}>
            <div className="google-review-meta">
              <div className="google-review-identity">
                <h3>
                  {review.sourceUrl
                    ? (
                        <a
                          className="google-review-profile-link"
                          href={review.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {review.name}
                        </a>
                      )
                    : review.name}
                </h3>
                <span className="google-review-source">Google review</span>
              </div>
              <div className="google-review-rating">
                <span className="google-review-stars" aria-hidden="true">
                  {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={15} fill="currentColor" />)}
                </span>
                <span>{review.rating}/5</span>
              </div>
            </div>
            <blockquote>{review.text}</blockquote>
          </article>
        ))}
      </div>
      <a
        className="google-reviews-link"
        href="https://share.google/WSeFIY6yoeIxjz868"
        target="_blank"
        rel="noopener noreferrer"
      >
        READ OUR GOOGLE REVIEWS <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </section>
  )
}
