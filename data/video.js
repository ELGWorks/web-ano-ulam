// YouTube link (o 11-letter ID) bawat ulam (galing sa napili mong video o sa web search). Palitan kung may mas bet kang video.
// Ang ulam na wala rito ay may "Hanapin sa YouTube" na link.
const LINK = {
  'beef-tapa': 'https://www.youtube.com/watch?v=i2m6eZKgtZU',
  'adobong-baka': 'https://www.youtube.com/watch?v=PLwNC8zcpWs',
  'adobong-manok': 'https://www.youtube.com/watch?v=FWjp0ieChzs', 'adobong-baboy': 'https://www.youtube.com/watch?v=Ix5Dnud1bl0', 'adobong-kangkong': 'https://www.youtube.com/watch?v=wnmrlZDgj5U',
  'adobong-pusit': 'https://www.youtube.com/watch?v=QaAoCv_IflM', 'sinigang-baboy': 'uRP16i5jN_k', 'sinigang-hipon': 'wj2mmLJluVg',
  'tinolang-manok': 'OaCgUHcTotg', 'nilagang-baka': '9_qL9mU0zkk', 'kare-kare': 'https://www.youtube.com/watch?v=kT3ehpeibVs',
  bistek: 'https://www.youtube.com/watch?v=xH746HwUlbQ', menudo: 'https://www.youtube.com/watch?v=F1QZ9gt-skc', afritada: 'https://www.youtube.com/watch?v=1hl-NCfEPUU', kaldereta: '0dFmjD2DLaQ',
  'ginataang-kalabasa': 'https://www.youtube.com/watch?v=hkS340uYkeg', laing: 'https://www.youtube.com/watch?v=sUgwuoiT3RU', 'bicol-express': 'https://www.youtube.com/watch?v=u6kAgfGVl28',
  pinakbet: 'https://www.youtube.com/watch?v=xNLonKXMYYw', 'ginisang-monggo': 'f7hNpIbhubY', chopsuey: 'https://www.youtube.com/watch?v=A6aG0riTiyw',
  'ampalaya-itlog': 'https://www.youtube.com/watch?v=kjh30OhdXgA', 'ginisang-giniling': 'lzoYF_GUhQA', 'arroz-caldo': 'https://www.youtube.com/watch?v=7lka80ZAays',
  sinangag: '6sQA13xd0kY', 'paksiw-bangus': 'j-fKQCmp00w', 'pancit-canton': 'bSMSTJUeoRo',
  'lumpiang-shanghai': 'https://www.youtube.com/watch?v=BIarUjm4U-0', 'pritong-galunggong': 'TZ4zKlJ-5Tg',
};

// Kunin ang ID kahit buong link ang inilagay (watch, youtu.be, shorts, embed).
const kuninId = (link) => link.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1] || link;
export const VIDEO = Object.fromEntries(Object.entries(LINK).map(([ulam, link]) => [ulam, kuninId(link)]));

// May sarili kang picture? Ilagay sa public/ulam/ at ilista rito, hal. { bistek: '/ulam/bistek.jpg' }
export const SARILING_LARAWAN = {};