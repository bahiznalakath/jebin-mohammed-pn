import React, { useState, useEffect } from 'react';
import { FloralCornerCluster } from './FloralAssets';
import { InvitationEnvelope } from './InvitationEnvelope';

interface InvitationOpeningProps {
  onComplete: () => void;
  onStartMusic: () => void;
}

export const InvitationOpening: React.FC<InvitationOpeningProps> = ({
  onComplete,
  onStartMusic,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartMusic();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    window.setTimeout(() => {
      setIsFadingOut(true);
    }, 850);

    window.setTimeout(() => {
      onComplete();
    }, 1350);
  };

  useEffect(() => {
    // Prevent background scroll while cover is shown
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      className={`opening-overlay ${isFadingOut ? 'is-fading-out' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      <div className="opening-floral opening-floral--top" aria-hidden="true">
        <FloralCornerCluster />
      </div>

      <div className="opening-center">
        <InvitationEnvelope isOpening={isOpening} onOpen={handleOpen} />
      </div>

      <div className="opening-floral opening-floral--bottom" aria-hidden="true">
        <FloralCornerCluster />
      </div>
    </div>
  );
};
