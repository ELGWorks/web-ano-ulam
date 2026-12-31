'use client';

import { createContext, useContext } from 'react';

export const Paborito = createContext({ paborito: new Set(), pusuan: () => {} });

export default function Puso({ ulam, may = false }) {
  const { paborito, pusuan } = useContext(Paborito);
  const meron = paborito.has(ulam.id);
  return (
    <button className={may ? 'puso may-salita' : 'puso'} aria-pressed={meron} onClick={() => pusuan(ulam.id)}
      aria-label={may ? undefined : `${meron ? 'Alisin sa' : 'Idagdag sa'} paborito: ${ulam.pangalan}`}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d="M12 21s-8-5.2-8-11.2C4 6.6 6.2 4.5 8.8 4.5c1.6 0 2.6.8 3.2 1.8.6-1 1.6-1.8 3.2-1.8 2.6 0 4.8 2.1 4.8 5.3C20 15.8 12 21 12 21z" />
      </svg>
      {may && <span>{meron ? 'Paborito mo na, ayiee' : 'Gawing paborito'}</span>}
    </button>
  );
}
