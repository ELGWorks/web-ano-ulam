// YouTube link (o 11-letter ID) bawat ulam (galing sa web search). Palitan kung may mas bet kang video.
// Ang ulam na wala rito ay may "Hanapin sa YouTube" na link.
const LINK = {
  'adobong-manok': 'k1TZ2M1e9oE', 'adobong-baboy': 'tB-Mgvd8fDQ', 'adobong-kangkong': 'lneZRlp25II',
  'adobong-pusit': 'qPwtHx-3MCo', 'sinigang-baboy': 'uRP16i5jN_k', 'sinigang-hipon': 'wj2mmLJluVg',
  'tinolang-manok': 'OaCgUHcTotg', 'nilagang-baka': '9_qL9mU0zkk', 'kare-kare': 'ZLAL9ezSmBE',
  bistek: 'KPT-eJ0NwmU', menudo: 'BkGS7z4-eEU', afritada: 'HWrPOY70XXo', kaldereta: '0dFmjD2DLaQ',
  'ginataang-kalabasa': 'oobFeFWOfTk', laing: 'ofCDRm6FLOE', 'bicol-express': 'uaE5d9hfReY',
  pinakbet: '88eiSwlBWF4', 'ginisang-monggo': 'f7hNpIbhubY', chopsuey: 'iSF8xsJeMHY',
  'ampalaya-itlog': 'vdLT1w-Rk_A', 'ginisang-giniling': 'lzoYF_GUhQA', 'arroz-caldo': 'QGpP5hVSkDY',
  sinangag: '6sQA13xd0kY', 'paksiw-bangus': 'j-fKQCmp00w', 'pancit-canton': 'bSMSTJUeoRo',
  'lumpiang-shanghai': 'O8rPPDKCFEg', 'pritong-galunggong': 'TZ4zKlJ-5Tg',
};

// Kunin ang ID kahit buong link ang inilagay (watch, youtu.be, shorts, embed).
const kuninId = (link) => link.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1] || link;
export const VIDEO = Object.fromEntries(Object.entries(LINK).map(([ulam, link]) => [ulam, kuninId(link)]));

// May sarili kang picture? Ilagay sa public/ulam/ at ilista rito, hal. { bistek: '/ulam/bistek.jpg' }
export const SARILING_LARAWAN = {};
