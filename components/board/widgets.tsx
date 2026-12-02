'use client';

// HTML layers that sit on top of a drawn board (inside the 16:9 frame).
// Font sizes scale with the frame (cqw), so the text stays readable from the back row.

import type { ReactNode } from 'react';

const fz = (px: number) => `${px / 16}cqw`;

/* =========================================================== THE LAST PAGE: any questions? */
function Finale() {
  return (
    <div className="wg-finale">
      <h2 style={{ fontSize: fz(170) }}>Any questions?</h2>
    </div>
  );
}

export const WIDGETS: Record<string, (p: { step: number }) => ReactNode> = {
  finale: () => <Finale />,
};
