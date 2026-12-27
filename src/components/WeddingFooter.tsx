import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { FloralSprig } from './FloralAssets';

export const WeddingFooter: React.FC = () => {
  return (
    <footer className="wedding-footer">
      <FloralSprig className="wedding-footer__sprig" />
      <p className="wedding-footer__blessing">
        {WEDDING_CONFIG.invitation.footerBlessing}
      </p>
      <p className="wedding-footer__names">
        {WEDDING_CONFIG.couple.combinedShortNames}
      </p>
    </footer>
  );
};
