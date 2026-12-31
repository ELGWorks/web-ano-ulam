# Web, ano ulam?

Next.js SPA na frontend lang. Walang backend, walang API key.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # static files sa out/, puwedeng i-upload kahit saang static host

- Mga sangkap: `data/sangkap.js`
- Mga ulam (35): `data/ulam.js`
- Lohika ng pagtutugma (kumpleto, o 1–3 ang kulang): `app/match.js`

Ang tubig ay ipinapalagay na laging meron. Ang mga "puwedeng idagdag" ay hindi binibilang.

Mga pahina: `#/` kusina, `#/resipe` listahan ng ulam, `#/ulam/<id>` buong resipe, `#/gulat` Gulatin mo ako.
- Video at picture ng ulam: `data/video.js` (kailangan ng internet)

Ang "Gulatin mo ako" ay isang beses lang bawat araw (naka-save sa browser). Para i-test ulit, burahin ang `web-ano-ulam:gulat` sa localStorage.
- Logo: `public/logo.svg`; favicon `app/icon.svg`; link preview `app/opengraph-image.png`
- SEO: sa Vercel, kusang tama ang domain. Sa ibang host: `SITE_URL=https://domain-mo npm run build`
