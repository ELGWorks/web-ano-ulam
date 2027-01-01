'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { KATEGORYA, PANGALAN } from '../data/sangkap';
import { ULAM } from '../data/ulam';
import { hanapinAngUlam } from './match';
import Larawan from './larawan';
import { PANGALAN_NG_SITE } from '../data/site';
import Footer from './footer';
import Puso, { Paborito } from './puso';
import { VIDEO } from '../data/video';

const SUSI = 'web-ano-ulam:meron';
const SUSI_PABORITO = 'web-ano-ulam:paborito';
const SUSI_GULAT = 'web-ano-ulam:gulat';
const ARAW = ['Linggo', 'Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado'];
const URI = { lahat: 'Lahat', manok: 'Manok', baboy: 'Baboy', baka: 'Baka', isda: 'Isda at lamang-dagat', gulay: 'Gulay', pancit: 'Pancit', almusal: 'Almusal' };

export default function Home() {
  const [meron, setMeron] = useState(() => new Set());
  const [handa, setHanda] = useState(false);
  const [nakabukas, setNakabukas] = useState(() => new Set(['laging']));
  const [tingin, setTingin] = useState('kusina'); // para sa mobile
  const [ruta, setRuta] = useState('');
  const [gulat, setGulat] = useState(null); // { id, mensahe, petsa, tapos }
  const [paborito, setPaborito] = useState(() => new Set());
  const lalim = useRef(0); // ilang pahina na ang nabuksan sa loob ng app
  const puwesto = useRef({}); // scroll ng bawat pahina

  // Hash routing para gumana ang back button ng browser.
  useEffect(() => {
    const basahin = () => setRuta(window.location.hash.replace(/^#\/?/, ''));
    const lumipat = (e) => { lalim.current = e.state?.lalim || 0; basahin(); };
    lalim.current = window.history.state?.lalim || 0;
    basahin();
    window.addEventListener('popstate', lumipat);
    window.addEventListener('hashchange', basahin);
    return () => { window.removeEventListener('popstate', lumipat); window.removeEventListener('hashchange', basahin); };
  }, []);
  useLayoutEffect(() => { window.scrollTo(0, puwesto.current[ruta] || 0); }, [ruta]);

  const punta = (bago) => {
    if (bago === ruta) return window.scrollTo(0, 0);
    puwesto.current[ruta] = window.scrollY;
    if (bago.startsWith('ulam/')) puwesto.current[bago] = 0;
    // pushState (hindi location.hash) para hindi mag-reload ang Next.js pag nag-back.
    lalim.current += 1;
    window.history.pushState({ lalim: lalim.current }, '', `#/${bago}`);
    setRuta(bago);
  };
  const bumalik = () => (lalim.current > 0 ? window.history.back() : punta(''));
  const buksan = (u) => punta(`ulam/${u.id}`);

  // Take it or leave it: isang gulat lang bawat araw.
  const bumunot = () => {
    const ngayon = new Date();
    const petsa = ngayon.toDateString();
    if (gulat?.petsa === petsa) return;
    try {
      const luma = JSON.parse(localStorage.getItem(SUSI_GULAT));
      if (luma?.petsa === petsa && ULAM.some((u) => u.id === luma.id)) return setGulat({ ...luma, tapos: true });
    } catch {}
    const araw = ngayon.getDay();
    let pili = ULAM[Math.floor(Math.random() * ULAM.length)];
    let mensahe = '';
    if (araw === 5 && Math.random() < 0.5) {
      pili = ULAM.find((u) => u.id === 'ginisang-monggo');
      mensahe = 'Biyernes ngayon ah… masarap mag munggo with gigi!!';
    } else if (Math.random() < 0.35) {
      mensahe = `${pili.pangalan} para sa araw ng ${ARAW[araw]}!`;
    }
    const bago = { id: pili.id, mensahe, petsa };
    try { localStorage.setItem(SUSI_GULAT, JSON.stringify(bago)); } catch {}
    setGulat({ ...bago, tapos: false });
  };
  const gulatin = () => { bumunot(); punta('gulat'); };
  const uwi = () => { setTingin('kusina'); punta(''); };
  useEffect(() => { if (ruta === 'gulat' && !gulat) bumunot(); }, [ruta, gulat]);
  useEffect(() => {
    if (ruta !== 'gulat' || !gulat || gulat.tapos) return;
    const t = setTimeout(() => setGulat((g) => ({ ...g, tapos: true })), 2200);
    return () => clearTimeout(t);
  }, [ruta, gulat]);

  // Tandaan ang mga pinili kahit i-refresh.
  useEffect(() => {
    try {
      const luma = JSON.parse(localStorage.getItem(SUSI) || '[]');
      setMeron(new Set(luma.filter((id) => PANGALAN[id])));
    } catch {}
    try { setPaborito(new Set(JSON.parse(localStorage.getItem(SUSI_PABORITO) || '[]'))); } catch {}
    setHanda(true);
  }, []);
  useEffect(() => {
    if (!handa) return;
    try { localStorage.setItem(SUSI, JSON.stringify([...meron])); } catch {}
  }, [meron, handa]);

  useEffect(() => {
    if (!handa) return;
    try { localStorage.setItem(SUSI_PABORITO, JSON.stringify([...paborito])); } catch {}
  }, [paborito, handa]);
  const pusuan = (id) => setPaborito((dati) => {
    const bago = new Set(dati);
    bago.has(id) ? bago.delete(id) : bago.add(id);
    return bago;
  });

  const { kumpleto, kulang } = useMemo(() => hanapinAngUlam(meron), [meron]);

  const pindot = (id) => setMeron((dati) => {
    const bago = new Set(dati);
    bago.has(id) ? bago.delete(id) : bago.add(id);
    return bago;
  });

  const buksanIsara = (id) => setNakabukas((dati) => {
    const bago = new Set(dati);
    bago.has(id) ? bago.delete(id) : bago.add(id);
    return bago;
  });

  const napili = ruta.startsWith('ulam/') ? ULAM.find((u) => u.id === ruta.slice(5)) : null;
  if (napili) return (
    <Paborito.Provider value={{ paborito, pusuan }}>
      <Resipe key={napili.id} ulam={napili} meron={meron} bumalik={bumalik} gulatin={gulatin} uwi={uwi} />
    </Paborito.Provider>
  );

  const tab = ['resipe', 'paborito', 'gulat'].includes(ruta) ? ruta : '';
  return (
    <Paborito.Provider value={{ paborito, pusuan }}>
    <div className={tab ? 'app buo' : 'app'} data-tingin={tingin}>
      <header className="karatula">
        <div className="tatak-hanay">
          <img src="/logo.svg" alt="" onClick={uwi} />
          <div>
            <h1><button className="tatak" onClick={uwi}>{PANGALAN_NG_SITE}</button></h1>
            <p className="slogan">Online ulam suggester mo… charot!</p>
          </div>
        </div>
        <nav aria-label="Pangunahin">
          <button aria-current={tab === '' ? 'page' : undefined} onClick={() => punta('')}>Ang kusina mo</button>
          <button aria-current={tab === 'resipe' ? 'page' : undefined} onClick={() => punta('resipe')}>May fantasy ka na?</button>
          <button aria-current={tab === 'paborito' ? 'page' : undefined} onClick={() => punta('paborito')}>Mga paborito hehe</button>
          <button className="gulatin" aria-current={tab === 'gulat' ? 'page' : undefined} onClick={gulatin}>Gulatin mo ako</button>
        </nav>
      </header>

      {tab === 'resipe' && <MgaResipe buksan={buksan} />}
      {tab === 'paborito' && (
        <main className="hapag">
          <h2>Mga paborito hehe</h2>
          {paborito.size === 0 ? (
            <p className="wala">Waley ka pang paborito, mima. Pindutin ang puso sa ulam na bet mo.</p>
          ) : (
            <ul className="listahan">
              {ULAM.filter((u) => paborito.has(u.id)).map((u) => <Plato key={u.id} ulam={u} bukas={() => buksan(u)} />)}
            </ul>
          )}
          <Footer />
        </main>
      )}
      {tab === 'gulat' && gulat && (
        <Gulat ulam={ULAM.find((u) => u.id === gulat.id)} mensahe={gulat.mensahe} tapos={gulat.tapos} meron={meron} buksan={buksan} />
      )}
      {tab === '' && (
        <>
      <aside className="kusina" aria-label="Mga sangkap">
        <div className="kusina-ulo">
          <h2>Ang kusina mo</h2>
          <div className="bilang">
            <span>{meron.size} ang napili{meron.size > 0 ? ', bongga!' : ''}</span>
            {meron.size > 0 && <button className="burahin" onClick={() => setMeron(new Set())}>Burahin lahat, baklush</button>}
          </div>
        </div>
        {KATEGORYA.map((k) => {
          const bukas = nakabukas.has(k.id);
          const napili = Object.keys(k.sangkap).filter((id) => meron.has(id)).length;
          return (
            <section key={k.id} className="kategorya">
              <h3>
                <button aria-expanded={bukas} aria-controls={`kat-${k.id}`} onClick={() => buksanIsara(k.id)}>
                  <span>{k.pangalan}</span>
                  {napili > 0 && <span className="tally" aria-label={`${napili} ang napili`}>{napili}</span>}
                </button>
              </h3>
              <div className="chips" id={`kat-${k.id}`} hidden={!bukas}>
                {Object.entries(k.sangkap).map(([id, pangalan]) => (
                  <button key={id} className="chip" aria-pressed={meron.has(id)} onClick={() => pindot(id)}>
                    {pangalan}
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </aside>

      <main className="hapag">
        {meron.size > 0 && (
          <>
            <section>
              <h2>Keri mo nang lutuin, baklita <span className="tally">{kumpleto.length}</span></h2>
              {kumpleto.length === 0 ? (
                <p className="wala">Charot, waley pa tayong kumpletong ulam. Dagdag ka pa ng sangkap, mars!</p>
              ) : (
                <ul className="listahan">
                  {kumpleto.map((u) => <Plato key={u.id} ulam={u} bukas={() => buksan(u)} />)}
                </ul>
              )}
            </section>
            {kulang.length > 0 && (
              <section>
                <h2>Ito na lang ang kulang, mima, para sa: <span className="tally">{kulang.length}</span></h2>
                <ul className="listahan">
                  {kulang.map(({ ulam, wala }) => (
                    <Plato key={ulam.id} ulam={ulam} wala={wala} bukas={() => buksan(ulam)} />
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
        <Footer />
      </main>

      <nav className="ibaba">
        <button onClick={() => { setTingin(tingin === 'kusina' ? 'ulam' : 'kusina'); window.scrollTo(0, 0); }}
          disabled={meron.size === 0 && tingin === 'kusina'}>
          {tingin === 'ulam' ? 'Balik sa kusina, baccla'
            : meron.size === 0 ? 'Pili muna ng sangkap, anteh'
            : `Silipin ang ulam (${kumpleto.length} keri, ${kulang.length} may kulang)`}
        </button>
      </nav>

        </>
      )}
    </div>
    </Paborito.Provider>
  );
}

function MgaResipe({ buksan }) {
  const [hanap, setHanap] = useState('');
  const [uri, setUri] = useState('lahat');
  const q = hanap.trim().toLowerCase();
  const lumabas = ULAM.filter((u) => (uri === 'lahat' || u.uri === uri) && u.pangalan.toLowerCase().includes(q))
    .sort((a, b) => a.pangalan.localeCompare(b.pangalan));
  return (
    <main className="hapag">
      <h2>Anong fantasy mong lutuin, baklush?</h2>
      <input type="search" value={hanap} onChange={(e) => setHanap(e.target.value)}
        placeholder="Hanapin mo, mars, hal. adobo" aria-label="Hanapin ang ulam" />
      <div className="chips salain">
        {Object.entries(URI).map(([id, pangalan]) => (
          <button key={id} className="chip" aria-pressed={uri === id} onClick={() => setUri(id)}>{pangalan}</button>
        ))}
      </div>
      {lumabas.length === 0 ? (
        <p className="wala">Waley pa kaming ganyang resipe, ses. Try mo ibang pangalan o kategorya.</p>
      ) : (
        <ul className="listahan">{lumabas.map((u) => <Plato key={u.id} ulam={u} bukas={() => buksan(u)} />)}</ul>
      )}
      <Footer />
    </main>
  );
}

function Gulat({ ulam, mensahe, tapos, meron, buksan }) {
  const wala = ulam.sangkap.map(([id]) => id).filter((id) => !meron.has(id));
  return (
    <main className="hapag gulat" aria-live="polite">
      <p className="hula">Ang ulam for today ayyyyy{tapos ? '…' : <span className="tuldok"><i>.</i><i>.</i><i>.</i></span>}</p>
      {tapos && (
        <div className="tada">
          {mensahe && <p className="bati">{mensahe}</p>}
          <p className="sigaw">Tada!</p>
          <Larawan ulam={ulam} />
          <h2>{ulam.pangalan}</h2>
          <p>{ulam.paglalarawan}</p>
          {meron.size > 0 && (
            <p className={wala.length ? 'kulang' : 'kumpleto'}>
              {wala.length ? `Waley ka pa ng: ${wala.map((id) => PANGALAN[id]).join(', ')}` : 'Kumpleto rekados ka, pak! Gora na!'}
            </p>
          )}
          <div className="aksyon">
            <button className="pangunahin" onClick={() => buksan(ulam)}>Paano lutuin</button>
          </div>
          <p className="paalala detalye">Walang tsubibo, take it or leave it! Bukas ka na ulit magpagulat, baklita.</p>
        </div>
      )}
      <Footer />
    </main>
  );
}

function Plato({ ulam, wala, bukas }) {
  return (
    <li>
      <button className={wala ? 'plato may-kulang' : 'plato'} onClick={bukas}>
        <Larawan ulam={ulam} />
        <strong>{ulam.pangalan}</strong>
        <span className="paglalarawan">{ulam.paglalarawan}</span>
        {wala && <span className="kulang">Waley pa: {wala.map((id) => PANGALAN[id]).join(', ')}</span>}
        <span className="detalye">{oras(ulam.minuto)}, pang-{ulam.tao} katao</span>
      </button>
      <Puso ulam={ulam} />
    </li>
  );
}

function oras(m) {
  if (m < 60) return `${m} minuto`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} oras at ${m % 60} minuto` : `${h} oras`;
}

// Pampagaan ng loob sa una at huling hakbang. Hindi nagbabago ang mismong instruction.
const SIMULA = ['Gora, mima!', 'Ready na, baklush?', 'Kalma lang, anteh.', 'Asikasuuu na, mars!'];
const WAKAS = ['Pak, ganern!', 'Winner ka, baccla!', 'Kainan na, walang charurut!', 'Bongga mo, baklita!'];

function Resipe({ ulam, meron, bumalik, gulatin, uwi }) {
  const pamagat = useRef(null);
  useEffect(() => { pamagat.current.focus({ preventScroll: true }); }, []);
  const n = ulam.id.length;
  const video = VIDEO[ulam.id];
  const hanapSaYouTube = `https://www.youtube.com/results?search_query=${encodeURIComponent(`paano magluto ng ${ulam.pangalan}`)}`;
  const linya = ([id, dami]) => (
    <li key={id}>
      <span>{PANGALAN[id]}<em>{dami}</em></span>
      {meron.size > 0 && <b className={meron.has(id) ? 'meron' : 'wala-pa'}>{meron.has(id) ? 'Meron, pak!' : 'Waley pa'}</b>}
    </li>
  );
  return (
    <main className="resipe">
      <div className="itaas">
        <button onClick={bumalik}>Balik, mima</button>
        <button className="tatak" onClick={uwi}><img src="/logo.svg" alt="" width="32" height="32" />{PANGALAN_NG_SITE}</button>
        <button className="gulatin" onClick={gulatin}>Gulatin mo ako</button>
      </div>
      <header>
        <h1 ref={pamagat} tabIndex={-1}>{ulam.pangalan}</h1>
        <p>{ulam.paglalarawan}</p>
        <p className="detalye">{oras(ulam.minuto)}, pang-{ulam.tao} katao</p>
        <Puso ulam={ulam} may />
      </header>
      <div className="hati">
        <section>
          <h2>Mga rekados, baklush</h2>
          <ul className="sangkap">{ulam.sangkap.map(linya)}</ul>
          {ulam.opsyonal.length > 0 && (
            <>
              <h3>Puwedeng idagdag, kung feel mo</h3>
              <ul className="sangkap">{ulam.opsyonal.map(linya)}</ul>
            </>
          )}
        </section>
        <section>
          <h2>Paraan, asikasuuu!</h2>
          {ulam.opsyonal.length > 0 && <p className="detalye">Ang mga nasa “Puwedeng idagdag” ay isama lang kung meron ka, anteh.</p>}
          <ol>
            {ulam.hakbang.map((h, i) => (
              <li key={h}>
                {i === 0 && <b className="cheer">{SIMULA[n % SIMULA.length]} </b>}
                {h}
                {i === ulam.hakbang.length - 1 && <b className="cheer"> {WAKAS[n % WAKAS.length]}</b>}
              </li>
            ))}
          </ol>
        </section>
        <section className="video">
          <h2>Hindi keri nang walang visuals? Heto video tuts, teh</h2>
          <p className="paunawa"><b>Paunawa, mima:</b> kung susundan mo ang video, asahan mong may mga sangkap doon na wala sa listahan ng website na ’to. Puwede ring iba ang sukat at paraan.</p>
          {video ? (
            <>
              <iframe src={`https://www.youtube-nocookie.com/embed/${video}`} title={`Video kung paano lutuin ang ${ulam.pangalan}`}
                loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowFullScreen />
              <p className="detalye">Ayaw mag-play? <a href={`https://www.youtube.com/watch?v=${video}`} target="_blank" rel="noreferrer">Buksan sa YouTube</a></p>
            </>
          ) : (
            <p>Waley pa kaming napiling video rito, ses. <a href={hanapSaYouTube} target="_blank" rel="noreferrer">Hanapin sa YouTube</a></p>
          )}
        </section>
      </div>
      <Footer />
    </main>
  );
}