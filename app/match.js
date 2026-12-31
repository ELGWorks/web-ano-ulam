import { ULAM } from '../data/ulam';

export const MAX_KULANG = 3;

/** Hatiin ang mga ulam: kumpleto, at yung 1–3 na lang ang kulang. */
export function hanapinAngUlam(meron) {
  const kumpleto = [];
  const kulang = [];
  if (meron.size === 0) return { kumpleto, kulang };
  for (const ulam of ULAM) {
    const wala = ulam.sangkap.map(([id]) => id).filter((id) => !meron.has(id));
    if (wala.length === 0) kumpleto.push(ulam);
    else if (wala.length <= MAX_KULANG && wala.length < ulam.sangkap.length) kulang.push({ ulam, wala });
  }
  kulang.sort((a, b) => a.wala.length - b.wala.length);
  return { kumpleto, kulang };
}
