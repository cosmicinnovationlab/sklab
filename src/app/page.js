'use client';

/*
  SK Art – Dehri On Sone  |  app/page.js
  Needs:  npm i framer-motion
  Also put page.module.css next to this file.
  Shop photos expected in /public/images as .jpeg (see SHOP below).
*/

import { useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google';
import s from './page.module.css';

const head = Bricolage_Grotesque({ subsets: ['latin'], variable: '--f-head' });
const body = DM_Sans({ subsets: ['latin'], variable: '--f-body' });

/* ---------- details (edit here) ---------- */
const PHONE = '6203340945'; // shown as 06203 340945; confirm this is the number you want customers to call
const SHOP = {
  front: '/images/shop_building_front_image_portrait_size_skart.jpeg',
  team: '/images/all_working_in_office_skart.jpeg',
  explain: '/images/explaining_design_to_customer_skart.jpeg',
  inside: '/images/inside_office_skart.jpeg',
};
const ADDRESS = 'Station Road, near Chuna Bhatta, Jakhi Bigha, Dehri On Sone, Bihar 821305';
const MAP = 'https://www.google.com/maps?q=SK+Art+Chuna+Bhatta+Station+Road+Dehri+On+Sone&output=embed';

/* Open-licence (Creative Commons) photos via LoremFlickr by keyword. Swap `kw` or put your own /images/... path in `img`. */
const stock = (kw, n) => `https://loremflickr.com/800/640/${kw}?lock=${n}`;

const SERVICES = [
  {
    id: 'flex', no: '01', title: 'Flex Printing', hi: 'फ्लेक्स प्रिंटिंग', span: 'wide', img: stock('billboard,signboard', 11),
    note: 'Shop boards, hoardings and banners that make your business easy to spot.',
    items: ['Flex Board Printing', 'Vinyl Printing', 'Retro Printing', 'One Way Printing', 'Glow Shine Board', 'Black Back Printing', 'Transparent Sticker']
  },
  {
    id: 'uv', no: '02', title: 'UV Printing', hi: 'यूवी प्रिंटिंग', span: 'wide', img: stock('printing,colorful', 22),
    note: 'Colour printing straight onto acrylic, fabric, canvas, sunboard and more.',
    items: ['Fabric Light Board', 'Acrylic UV Printing', 'Fabric UV Printing', 'Sunboard UV Printing', 'Translight Printing', 'Wallpaper Printing', 'Canvas Printing']
  },
  {
    id: 'cnc', no: '03', title: 'CNC Cutting', hi: 'सीएनसी कटिंग', span: '', img: stock('woodwork,router', 33),
    note: 'Cutting for jali, panels and décor work.',
    items: ['MDF Cutting', 'Jali Cutting', 'HDMR Cutting', 'WPC Cutting', 'HL Sheet Cutting']
  },
  {
    id: 'laser', no: '04', title: 'Laser Cutting', hi: 'लेज़र कटिंग', span: '', img: stock('laser,engraving', 44),
    note: 'Neat cutting for letters, signs and light boards.',
    items: ['Acrylic Cutting', '3D Letters', '2D Light Board', 'Metal Letter Light Board']
  },
  {
    id: 'marble', no: '05', title: 'Marble & Granite', hi: 'मार्बल राइटिंग', span: '', img: stock('marble,engraving', 55),
    note: 'Writing and jali work on marble and granite.',
    items: ['Marble Writing', 'Granite Writing', 'Granite Jali', 'Marble Jali']
  },
  {
    id: 'digital', no: '06', title: 'Digital Printing', hi: 'डिजिटल प्रिंट', span: 'wide', img: stock('stationery,business,card', 66),
    note: 'Visiting cards, stickers, labels and sheets for everyday jobs.',
    items: ['12×18 Printing', 'Sticker Sheet', 'Vinyl Sheet', 'Texture Paper', 'Label Sticker', 'Visiting Card']
  },
  {
    id: 'cert', no: '07', title: 'Certificates & ID Cards', hi: 'सर्टिफिकेट / आईडी', span: '', img: stock('certificate,award', 77),
    note: 'For schools, institutes and events.',
    items: ['Certificates', 'School ID Cards', 'Lanyards']
  },
  {
    id: 'plotter', no: '08', title: 'Plotter Cutting', hi: 'प्लॉटर कटिंग', span: 'wide', img: stock('sticker,vinyl,cutting', 88),
    note: 'Sticker, radium and vinyl cutting.',
    items: ['Sticker Cutting', 'Radium Cutting', 'Vinyl Cutting', 'Retro Printing & Cutting']
  },
];

const MARQUEE = SERVICES.flatMap((c) => c.items).slice(0, 18);

const STEPS = [
  ['Tell us what you need', 'Walk in, call or WhatsApp. Size, material, where it will go – a rough idea is enough.'],
  ['We design it with you', 'We prepare the design, show it to you, and make changes until you are happy – before anything is printed.'],
  ['Print or cut', 'Your job goes on the right machine – flex, UV, laser, CNC or plotter – and is finished properly.'],
  ['Collect your order', 'Pick it up from the shop, ready to use.'],
];

const REVIEWS = [
  ['Chhotu Nishad', 'Best quality product.'],
  ['Aditya Sharma', 'Best in printing services.'],
];

/* ---------- tiny helpers ---------- */
const I = {
  phone: 'M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z',
  pin: 'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z',
  clock: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 5h-2v6l5 3 1-1.7-4-2.3z',
  star: 'M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18l-6.5 4 1.7-7.4-5.7-5 7.5-.7z',
  wa: 'M12 2a10 10 0 00-8.7 14.9L2 22l5.2-1.4A10 10 0 1012 2zm-3.2 5.5c.3 0 .5 0 .7.5l.8 1.900c.1.2 0 .4-.1.6l-.5.7c.5 1 1.400 1.900 2.500 2.500l.7-.8c.2-.2.4-.2.6-.1l1.900.9c.2.1.3.2.3.4 0 .6-.5 1.500-1.300 1.700-1 .3-2.700 0-4.700-1.600-1.700-1.300-2.700-3-2.900-4.100-.1-1 .6-2.100 1.200-2.100z',
  arrow: 'M5 12h14m-6-6l6 6-6 6',
};
const Ic = ({ d, size = 18, stroke }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden fill={stroke ? 'none' : 'currentColor'} stroke={stroke ? 'currentColor' : 'none'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const Reveal = ({ children, delay = 0, className, y = 28 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false);
  if (bad) return <div className={`${className} ${s.ph}`} role="img" aria-label={alt} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setBad(true)} />;
}

function Tilt({ children, className }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18 };
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), spring);
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), spring);
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- sections ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [['Services', '#services'], ['How it works', '#process'], ['The shop', '#shop'], ['Get a quote', '#quote']];
  return (
    <header className={s.nav}>
      <a href="#top" className={s.logo}>
        <span className={s.dots}><i /><i /><i /></span>SK Art
      </a>
      <nav className={`${s.links} ${open ? s.open : ''}`}>
        {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      </nav>
      <a className={s.callBtn} href={`tel:+91${PHONE}`}><Ic d={I.phone} size={16} /> Call</a>
      <button className={s.burger} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
  );
}

function Hero() {
  const words = ['Shop', 'boards', 'to', 'visiting', 'cards,'];
  return (
    <section id="top" className={s.hero}>
      <div className={s.heroText}>
        <Reveal><span className={s.tag}><b /> Printing &amp; signage · Dehri On Sone</span></Reveal>
        <h1>
          {words.map((w, i) => (
            <motion.span key={w} className={s.word} initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span>
          ))}
          <br />
          <motion.em className={s.hl} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, duration: 0.6 }}>all under one roof.</motion.em>
        </h1>
        <Reveal delay={0.4}>
          <p className={s.lead}>Flex, UV, laser, CNC and marble work, plus digital printing for cards, stickers and certificates. Visit us on Station Road, near Chuna Bhatta, Dehri On Sone.</p>
          <div className={s.cta}>
            <a href="#quote" className={s.btn}>Get a quote <Ic d={I.arrow} stroke /></a>
            <a href={`tel:+91${PHONE}`} className={s.btnGhost}><Ic d={I.phone} size={16} /> 06203 340945</a>
          </div>
        </Reveal>
      </div>

      <div className={s.heroArt}>
        <motion.div className={s.frame} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Img src={SHOP.front} alt="SK Art shop front on Station Road, Dehri" className={s.frontImg} />
        </motion.div>
        <motion.div className={`${s.float} ${s.f1}`} animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
          <Ic d={I.pin} size={16} /> Station Road, Chuna Bhatta
        </motion.div>
        <motion.div className={`${s.float} ${s.f2}`} animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 5 }}>
          Design + print, one place
        </motion.div>
      </div>
    </section>
  );
}

const Marquee = () => (
  <div className={s.marquee} aria-hidden>
    <div className={s.track}>
      {[...MARQUEE, ...MARQUEE].map((t, i) => <span key={i}>{t}<i /></span>)}
    </div>
  </div>
);

function Services() {
  return (
    <section id="services" className={s.sec}>
      <Reveal className={s.secHead}>
        <span className={s.kicker}>What we do</span>
        <h2>Printing for every need, big or small.</h2>
        <p>Flex, acrylic, wood, stone or paper – whatever the surface, we have the machine for it.</p>
      </Reveal>
      <div className={s.grid}>
        {SERVICES.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 0.08} className={c.span ? s.wide : ''}>
            <Tilt className={s.card}>
              <div className={s.cardImg}>
                <Img src={c.img} alt={`${c.title} work`} />
                <span className={s.no}>{c.no}</span>
              </div>
              <div className={s.cardBody}>
                <h3>{c.title} <small>{c.hi}</small></h3>
                <p>{c.note}</p>
                <ul>{c.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const Process = () => (
  <section id="process" className={`${s.sec} ${s.dark}`}>
    <Reveal className={s.secHead}>
      <span className={s.kicker}>How it works</span>
      <h2>Simple from start to finish.</h2>
    </Reveal>
    <ol className={s.steps}>
      {STEPS.map(([t, d], i) => (
        <Reveal key={t} delay={i * 0.1}>
          <li><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
        </Reveal>
      ))}
    </ol>
  </section>
);

const Shop = () => (
  <section id="shop" className={s.sec}>
    <div className={s.shopWrap}>
      <Reveal className={s.shopText}>
        <span className={s.kicker}>The shop</span>
        <h2>Come in and see it for yourself.</h2>
        <p>We are a local team on Station Road. Talk to us directly, see your design on screen, and change anything you like before it goes to print.</p>
        <p>Not sure about size or material? Come by and we will help you choose.</p>
        <div className={s.rating}>
          {REVIEWS.map(([n, q]) => (
            <blockquote key={n}>
              <div className={s.stars}>{'★★★★★'}</div>
              “{q}”<cite>{n} · Google review</cite>
            </blockquote>
          ))}
        </div>
      </Reveal>
      <div className={s.gallery}>
        {[[SHOP.explain, 'Explaining a design to a customer', s.g1], [SHOP.team, 'The SK Art team at work', s.g2], [SHOP.inside, 'Inside the SK Art office', s.g3]].map(([src, alt, cls], i) => (
          <Reveal key={alt} delay={i * 0.1} className={cls}>
            <motion.figure whileHover={{ scale: 1.03, rotate: i % 2 ? 1 : -1 }}>
              <Img src={src} alt={alt} />
              <figcaption>{alt}</figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

function Quote() {
  const [f, setF] = useState({ name: '', need: SERVICES[0].title, note: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (e) => {
    e.preventDefault();
    const msg = `नमस्ते SK Art, मेरा नाम ${f.name || 'ग्राहक'} है।\nमुझे *${f.need}* का काम करवाना है।${f.note ? `\nविवरण: ${f.note}` : ''}`;
    window.open(`https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
  };
  return (
    <section id="quote" className={`${s.sec} ${s.visit}`}>
      <Reveal className={s.formCard}>
        <span className={s.kicker}>Get a quote</span>
        <h2>Tell us what you need.</h2>
        <form onSubmit={send}>
          <label>Your name<input value={f.name} onChange={set('name')} placeholder="e.g. Rahul Kumar" /></label>
          <label>What do you need?
            <select value={f.need} onChange={set('need')}>{SERVICES.map((c) => <option key={c.id}>{c.title}</option>)}</select>
          </label>
          <label>Size / details<textarea rows="3" value={f.note} onChange={set('note')} placeholder="e.g. 10×4 ft flex board for my shop" /></label>
          <button className={s.btn}><Ic d={I.wa} size={18} /> Send on WhatsApp</button>
          <small>This opens WhatsApp with your message ready. Nothing is stored on this site.</small>
        </form>
      </Reveal>

      <Reveal delay={0.1} className={s.info}>
        <h3>Visit us</h3>
        <p><Ic d={I.pin} /> {ADDRESS}</p>
        <p><Ic d={I.clock} /> Opens 9:00 AM · Closes 9:00 PM</p>
        <p><Ic d={I.phone} /> <a href={`tel:+91${PHONE}`}>06203 340945</a></p>
        <iframe title="SK Art on Google Maps" src={MAP} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <a className={s.btnGhost} target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=SK+Art+Chuna+Bhatta+Dehri+On+Sone">Open in Google Maps <Ic d={I.arrow} stroke size={16} /></a>
      </Reveal>
    </section>
  );
}

const Footer = () => (
  <footer className={s.footer}>
    <div className={s.big}>SK Art</div>
    <p>Flex · UV · CNC · Laser · Marble · Digital · Plotter<br />{ADDRESS}</p>
    <small>© {new Date().getFullYear()} SK Art, Dehri On Sone. All rights reserved.</small>
  </footer>
);

export default function Page() {
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <main className={`${s.root} ${head.variable} ${body.variable}`}>
      <motion.div className={s.progress} style={{ scaleX: bar }} />
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Shop />
      <Quote />
      <Footer />
      <a className={s.waFloat} href={`https://wa.me/91${PHONE}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Ic d={I.wa} size={26} /></a>
    </main>
  );
}