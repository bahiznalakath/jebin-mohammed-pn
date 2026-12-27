import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface InvitationEnvelopeProps {
  isOpening: boolean;
  onOpen: () => void;
}

export const InvitationEnvelope: React.FC<InvitationEnvelopeProps> = ({
  isOpening,
  onOpen,
}) => {
  return (
    <div
      className={`envelope-stage ${isOpening ? 'is-opening' : ''}`}
      role="region"
      aria-label="Wedding Invitation Envelope"
    >
      <div className="envelope-card">
        {/* Top triangular envelope flap */}
        <div className="envelope-flap" aria-hidden="true">
          <div className="envelope-flap__inner" />
        </div>

        {/* Inner rising invitation preview card */}
        <div className="envelope-inner-sheet" aria-hidden="true">
          <span className="envelope-inner-sheet__monogram">J &amp; S</span>
          <span className="envelope-inner-sheet__date">
            {WEDDING_CONFIG.event.displayDate}
          </span>
        </div>

        {/* Envelope pocket front */}
        <div className="envelope-body">
          {/* Wax seal */}
          <div className="wax-seal" aria-hidden="true">
            <span className="wax-seal__text">J&amp;S</span>
          </div>

          <p className="envelope-subtitle">
            {WEDDING_CONFIG.invitation.coverSubtitle}
          </p>

          <h1 className="envelope-names">
            <span className="envelope-name-line">
              {WEDDING_CONFIG.couple.groomShortName}
            </span>
            <span className="envelope-amp">&amp;</span>
            <span className="envelope-name-line">
              {WEDDING_CONFIG.couple.brideShortName}
            </span>
          </h1>

          <p className="envelope-meta">
            {WEDDING_CONFIG.event.displayDate} &middot; {WEDDING_CONFIG.event.displayTime}
          </p>

          <button
            type="button"
            className="open-invitation-btn"
            onClick={onOpen}
            disabled={isOpening}
            aria-label="Open Wedding Invitation"
          >
            <span>{WEDDING_CONFIG.invitation.openButtonLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
