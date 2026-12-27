import React, { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import {
  buildFacebookShareUrl,
  buildWhatsAppShareUrl,
  copyInvitationLink,
  shareInvitation,
} from '../utils/share';

export const WhatsAppShare: React.FC = () => {
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [igCopied, setIgCopied] = useState(false);

  const handleShare = async () => {
    const mode = await shareInvitation();
    if (mode === 'native') {
      setSharedFeedback(true);
      window.setTimeout(() => setSharedFeedback(false), 2500);
    }
  };

  const handleInstagramShare = async () => {
    await copyInvitationLink();
    setIgCopied(true);
    window.setTimeout(() => setIgCopied(false), 3000);
  };

  return (
    <section
      className="section-block reveal-section"
      aria-labelledby="share-heading"
    >
      <p className="section-eyebrow">Share Invitation</p>
      <h2 id="share-heading" className="section-title">
        Invite Loved Ones
      </h2>

      <div className="share-stack">
        <button
          type="button"
          onClick={handleShare}
          className="btn-primary share-main-btn"
        >
          <Share2 size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{sharedFeedback ? 'INVITATION SHARED' : 'SHARE INVITATION'}</span>
        </button>

        <div className="share-platforms" aria-label="Share on social platforms">
          <a
            href={buildWhatsAppShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="share-icon-btn"
            aria-label="Share via WhatsApp"
            title="WhatsApp"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>WhatsApp</span>
          </a>

          <a
            href={buildFacebookShareUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="share-icon-btn"
            aria-label="Share via Facebook"
            title="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
            <span>Facebook</span>
          </a>

          <button
            type="button"
            onClick={handleInstagramShare}
            className="share-icon-btn"
            aria-label="Copy invitation link for Instagram"
            title="Instagram (Copy Link)"
          >
            {igCopied ? (
              <Check size={18} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            )}
            <span>{igCopied ? 'Link Copied' : 'Instagram'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
