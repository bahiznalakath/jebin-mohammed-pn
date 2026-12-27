import React from 'react';
import { FloralSprig } from './FloralAssets';

interface FloralDividerProps {
  className?: string;
}

export const FloralDivider: React.FC<FloralDividerProps> = ({ className = '' }) => {
  return (
    <div
      className={`floral-divider ${className}`}
      role="separator"
      aria-hidden="true"
    >
      <FloralSprig className="floral-divider__svg" />
    </div>
  );
};
