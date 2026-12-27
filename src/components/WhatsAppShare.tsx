import React, { useState } from 'react';
import { Share2, MessageCircle } from 'lucide-react';
import { buildWhatsAppShareUrl, shareInvitation } from '../utils/share';

export const WhatsAppShare: React.FC = () => {
  const [sharedFeedback, setSharedFeedback] = useState(false);

  const handleShare = async () => {
    const mode = await shareInvitation();
    if (mode === 'native') {
      setSharedFeedback(true);
      window.setTimeout(() => setSharedFeedback(false), 2500);
    }
  };

  return (
    <section
      className="section-block reveal-section"
      aria-labelledby="share-heading"
    >
      <p className="section-eyebrow">Spread The Joy</p>
      <h2 id="share-heading" className="section-title">
        Share With Family &amp; Friends
      </h2>
      <p className="section-description">
        Invite loved ones to join us in celebrating this blessed occasion.
      </p>

      <div className="action-button-group">
        <button
          type="button"
          onClick={handleShare}
          className="btn-primary"
        >
          <Share2 size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{sharedFeedback ? 'INVITATION SHARED' : 'SHARE INVITATION'}</span>
        </button>

        <a
          href={buildWhatsAppShareUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <MessageCircle size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>SHARE VIA WHATSAPP</span>
        </a>
      </div>
    </section>
  );
};
