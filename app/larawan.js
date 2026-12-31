'use client';

import { useState } from 'react';
import { SARILING_LARAWAN, VIDEO } from '../data/video';

// Sariling picture muna; kung wala, thumbnail ng video tutorial.
export default function Larawan({ ulam }) {
  const [palpak, setPalpak] = useState(null);
  const src = SARILING_LARAWAN[ulam.id] || (VIDEO[ulam.id] && `https://i.ytimg.com/vi/${VIDEO[ulam.id]}/mqdefault.jpg`);
  if (!src || palpak === src) return <span className="larawan waley">Waley pang pic, mima</span>;
  return <img className="larawan" src={src} alt="" loading="lazy" onError={() => setPalpak(src)} />;
}
