import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './globals.css';
import { PANGALAN_NG_SITE } from '../data/site';

// Kusang nakukuha ang domain sa Vercel. Sa ibang host, i-set ang SITE_URL bago mag-build.
const SITE_URL = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

const PAMAGAT = `${PANGALAN_NG_SITE}`;
const BUOD = 'Hindi alam kung anong ulam ngayon? Pindutin ang mga sangkap na meron ka at makakakita ka ng mga lutuing Pinoy (Filipino recipes) na may paraan ng pagluluto.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: PAMAGAT,
  description: BUOD,
  keywords: ['ano ulam', 'anong ulam ngayon', 'ulam ideas', 'lutuing Pinoy', 'Filipino recipes', 'paano magluto', 'adobo recipe', 'sinigang recipe'],
  alternates: { canonical: '/' },
  openGraph: { type: 'website', locale: 'tl_PH', url: '/', siteName: PANGALAN_NG_SITE, title: PAMAGAT, description: BUOD },
  twitter: { card: 'summary_large_image', title: PAMAGAT, description: BUOD },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tl">
      <body>{children}</body>
    </html>
  );
}
