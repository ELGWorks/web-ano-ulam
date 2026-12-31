// Mga sangkap ayon sa kategorya. Ang tubig ay ipinapalagay na laging meron.
export const KATEGORYA = [
  { id: 'laging', pangalan: 'Laging meron sa kusina', sangkap: {
    bawang: 'Bawang', sibuyas: 'Sibuyas', asin: 'Asin', paminta: 'Paminta', betsin: 'Betsin (MSG)',
    toyo: 'Toyo', suka: 'Suka', patis: 'Patis', mantika: 'Mantika', asukal: 'Asukal',
    kamatis: 'Kamatis', itlog: 'Itlog',
  } },
  { id: 'panimpla', pangalan: 'Iba pang panimpla, anteh', sangkap: {
    mantikilya: 'Mantikilya',
    bagoong: 'Bagoong alamang', laurel: 'Dahon ng laurel',
    luya: 'Luya', tomatosauce: 'Tomato sauce',
    sampalok: 'Pampaasim na sampalok', peanutbutter: 'Peanut butter', oystersauce: 'Oyster sauce',
  } },
  { id: 'karne', pangalan: 'Karne, mars', sangkap: {
    manok: 'Manok', baboy: 'Baboy', giniling: 'Giniling na baboy', baka: 'Baka',
  } },
  { id: 'isda', pangalan: 'Isda at lamang-dagat, ses', sangkap: {
    bangus: 'Bangus', galunggong: 'Galunggong (GG)', tilapia: 'Tilapia', hipon: 'Hipon', pusit: 'Pusit',
  } },
  { id: 'gulay', pangalan: 'Gulay at prutas, pang-glow up', sangkap: {
    patatas: 'Patatas', karot: 'Karot', repolyo: 'Repolyo', pechay: 'Pechay',
    kangkong: 'Kangkong', sitaw: 'Sitaw', talong: 'Talong', ampalaya: 'Ampalaya', kalabasa: 'Kalabasa',
    okra: 'Okra', labanos: 'Labanos', sayote: 'Sayote', malunggay: 'Malunggay', gabi: 'Dahon ng gabi',
    silihaba: 'Siling haba', labuyo: 'Siling labuyo', bellpepper: 'Bell pepper', mais: 'Mais',
    sibuyasdahon: 'Dahon ng sibuyas', calamansi: 'Calamansi', pinya: 'Pinya',
  } },
  { id: 'iba', pangalan: 'Gata, butil at iba pang ganap', sangkap: {
    gata: 'Gata ng niyog', gatas: 'Gatas na ebaporada', bigas: 'Bigas', kanin: 'Kaning lamig',
    monggo: 'Monggo', pancit: 'Pancit canton', wrapper: 'Balat ng lumpia', liverspread: 'Liver spread',
  } },
];

export const PANGALAN = Object.assign({}, ...KATEGORYA.map((k) => k.sangkap));
