import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FloralCornerCluster } from './FloralAssets';

export const MainWeddingInvitation: React.FC = () => {
  const { couple, invitation, event, venue } = WEDDING_CONFIG;

  return (
    <section
      className="invitation-card-section"
      aria-label="Main Wedding Invitation"
    >
      <article className="printed-card">
        {/* Top floral arrangement matching the reference card */}
        <div className="printed-card__floral printed-card__floral--top" aria-hidden="true">
          <FloralCornerCluster />
        </div>

        <div className="printed-card__content">
          <p className="printed-card__intro">{invitation.introLine}</p>

          <div className="printed-card__couple">
            <h2 className="printed-card__name">{couple.groomName}</h2>
            <p className="printed-card__parents">{couple.groomParents}</p>

            <div className="printed-card__amp" aria-hidden="true">
              &amp;
            </div>

            <h2 className="printed-card__name">{couple.brideName}</h2>
            <p className="printed-card__parents">{couple.brideParents}</p>
          </div>

          {/* Iconic 3-column date & time lockup from reference invitation */}
          <div
            className="printed-card__date-lockup"
            aria-label={`${event.weekdayLabel}, ${event.day} ${event.monthLabel} ${event.year} at ${event.displayTime}`}
          >
            <div className="date-side">
              <span className="date-side__rule" aria-hidden="true" />
              <span className="date-side__text">{event.weekdayLabel}</span>
              <span className="date-side__rule" aria-hidden="true" />
            </div>

            <div className="date-center">
              <span className="date-center__day">{event.day}</span>
              <span className="date-center__month">{event.monthLabel}</span>
              <span className="date-center__year">{event.year}</span>
            </div>

            <div className="date-side">
              <span className="date-side__rule" aria-hidden="true" />
              <span className="date-side__text">AT {event.displayTime}</span>
              <span className="date-side__rule" aria-hidden="true" />
            </div>
          </div>

          <div className="printed-card__venue">
            <p className="printed-card__venue-name">{venue.name}</p>
            <p className="printed-card__venue-place">{venue.cardLocality}</p>
          </div>
        </div>

        {/* Bottom floral arrangement matching the reference card */}
        <div className="printed-card__floral printed-card__floral--bottom" aria-hidden="true">
          <FloralCornerCluster />
        </div>
      </article>
    </section>
  );
};
