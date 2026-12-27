import React from 'react';

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  rotation: string;
  color: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '8%', size: 13, duration: '18s', delay: '0s', driftX: '34px', rotation: '210deg', color: '#E8CEC8' },
  { id: 2, left: '22%', size: 10, duration: '21s', delay: '4s', driftX: '-28px', rotation: '290deg', color: '#F2E2DA' },
  { id: 3, left: '38%', size: 14, duration: '17s', delay: '8s', driftX: '40px', rotation: '180deg', color: '#DFC0B8' },
  { id: 4, left: '56%', size: 11, duration: '22s', delay: '2s', driftX: '-36px', rotation: '310deg', color: '#EED8D2' },
  { id: 5, left: '74%', size: 13, duration: '19s', delay: '6s', driftX: '24px', rotation: '230deg', color: '#D8B9B3' },
  { id: 6, left: '89%', size: 10, duration: '20s', delay: '10s', driftX: '-22px', rotation: '260deg', color: '#F2E2DA' },
];

export const FloatingPetals: React.FC = () => {
  return (
    <div aria-hidden="true">
      {PETALS.map((petal) => (
        <svg
          key={petal.id}
          className="petal-particle"
          width={petal.size}
          height={petal.size * 1.3}
          viewBox="0 0 16 20"
          style={
            {
              left: petal.left,
              '--dur': petal.duration,
              '--delay': petal.delay,
              '--drift-x': petal.driftX,
              '--rot': petal.rotation,
            } as React.CSSProperties
          }
        >
          <path
            d="M8 1 C13 5, 15 12, 8 19 C1 12, 3 5, 8 1Z"
            fill={petal.color}
            fillOpacity="0.65"
          />
        </svg>
      ))}
    </div>
  );
};
