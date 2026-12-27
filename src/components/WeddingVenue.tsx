import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export const WeddingVenue: React.FC = () => {
  const { venue } = WEDDING_CONFIG;
  const [showMapPreview, setShowMapPreview] = useState(true);

  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    venue.mapEmbedQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      className="section-block reveal-section"
      aria-labelledby="venue-heading"
    >
      <p className="section-eyebrow">Wedding Venue</p>
      <h2 id="venue-heading" className="section-title">
        Location &amp; Directions
      </h2>

      <div className="venue-card">
        <div className="venue-card__icon" aria-hidden="true">
          <MapPin size={22} strokeWidth={1.6} />
        </div>

        <h3 className="venue-card__name">{venue.name}</h3>
        <p className="venue-card__address">Pathapiriyam, Edavanna, Kerala</p>

        {showMapPreview && (
          <div className="venue-map-frame">
            <iframe
              title={`Map preview for ${venue.name}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onError={() => setShowMapPreview(false)}
            />
          </div>
        )}

        <div className="venue-card__actions">
          <a
            href={venue.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
            <span>GET DIRECTIONS</span>
          </a>
        </div>
      </div>
    </section>
  );
};
