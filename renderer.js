/* Builds the interactive invitation from config.js and runs its animations and interactions. */
(function (root) {
  'use strict';

  /* ---------- Interface text (English / Urdu) ---------- */
  const labels = {
    en: {
      tap: 'Tap the book to open', openBook: 'Open the invitation', amp: '&', scroll: 'Scroll',
      saveDate: 'Save the dates', saveDateOne: 'Save the date', invitation: n => `${n} Invitation`, pull: 'Pull to Reveal', pullAria: n => `Pull the tassel to reveal the ${n} date`,
      seeYou: (w, d) => `See you on ${w}, ${d}`, units: ['Days', 'Hrs', 'Min', 'Sec'], begun: 'The celebrations have begun',
      addCal: 'Add to calendar', calDone: 'Calendar file saved. Open it to add all the events.', calTitle: 'Add to your calendar', calSub: 'Choose an event to add it to Google Calendar.', calSubOne: 'Add it to Google Calendar, or to Apple / Outlook.', calGoogle: 'Google', calAll: 'Apple / Outlook calendar (all events)', calOne: 'Apple / Outlook calendar', close: 'Close',
      swipeThrough: 'Swipe through the celebrations', festivities: 'Wedding Festivities', swipeAll: 'Swipe to see all events',
      prev: 'Previous event', next: 'Next event', showEvent: n => `Show ${n}`, mapOf: n => `Open ${n} in Google Maps`,
      invitedTo: 'You are invited to the', reception: n => `${n} Reception`,
      storyEyebrow: 'Moments', story: 'Our Story', swipeStory: 'Swipe through our memories',
      location: 'Location', viewLocation: 'Location', reach: 'How to Reach', directions: 'Get directions', copy: 'Copy address',
      copied: 'Address copied', copyFail: 'Copy this address: ',
      rsvpEyebrow: 'Kindly respond', message: 'Send Your Wishes', name: 'Your name', email: 'Email', attend: 'Will you be attending?',
      note: 'Your message', send: 'Send Message', namePlaceholder: 'Your full name', emailPlaceholder: 'you@example.com', select: 'Select…',
      wishes: 'Tell us which events you will join, and add your wishes…', yes: 'Joyfully accepts', no: 'Regretfully declines',
      love: 'With love', lang: 'اردو', langAria: 'Read in Urdu', musicOn: 'Pause music', musicOff: 'Play music',
      waOpen: 'WhatsApp is open with your reply. Press send there.', mailOpen: 'Your email draft is ready. Send it from your mail app.'
    },
    ur: {
      tap: 'کھولنے کے لیے کتاب کو چھوئیں', openBook: 'دعوت نامہ کھولیں', amp: 'و', scroll: 'نیچے دیکھیں',
      saveDate: 'تاریخیں یاد رکھیں', saveDateOne: 'تاریخ یاد رکھیں', invitation: n => `دعوتِ ${n}`, pull: 'کھینچ کر دیکھیں', pullAria: n => `${n} کی تاریخ دیکھنے کے لیے پھندنا کھینچیں`,
      seeYou: (w, d) => `${w}، ${d} کو ملاقات ہوگی`, units: ['دن', 'گھنٹے', 'منٹ', 'سیکنڈ'], begun: 'تقریبات شروع ہو چکی ہیں',
      addCal: 'کیلنڈر میں شامل کریں', calDone: 'کیلنڈر فائل محفوظ ہو گئی۔ تمام تقریبات شامل کرنے کے لیے اسے کھولیں۔', calTitle: 'اپنے کیلنڈر میں شامل کریں', calSub: 'گوگل کیلنڈر میں شامل کرنے کے لیے تقریب منتخب کریں۔', calSubOne: 'گوگل کیلنڈر یا ایپل / آؤٹ لک میں شامل کریں۔', calGoogle: 'گوگل', calAll: 'ایپل / آؤٹ لک کیلنڈر (تمام تقریبات)', calOne: 'ایپل / آؤٹ لک کیلنڈر', close: 'بند کریں',
      swipeThrough: 'تقریبات دیکھنے کے لیے سوائپ کریں', festivities: 'تقریباتِ شادی', swipeAll: 'تمام تقریبات کے لیے سوائپ کریں',
      prev: 'پچھلی تقریب', next: 'اگلی تقریب', showEvent: n => `${n} دکھائیں`, mapOf: n => `${n} نقشے پر دیکھیں`,
      invitedTo: 'آپ مدعو ہیں', reception: n => `دعوتِ ${n}`,
      storyEyebrow: 'یادیں', story: 'ہماری کہانی', swipeStory: 'یادیں دیکھنے کے لیے سوائپ کریں',
      location: 'مقام', viewLocation: 'مقام', reach: 'پہنچنے کا راستہ', directions: 'راستہ دیکھیں', copy: 'پتہ کاپی کریں',
      copied: 'پتہ کاپی ہو گیا', copyFail: 'یہ پتہ کاپی کریں: ',
      rsvpEyebrow: 'براہِ کرم جواب دیں', message: 'اپنی دعائیں بھیجیں', name: 'آپ کا نام', email: 'ای میل', attend: 'کیا آپ شرکت کریں گے؟',
      note: 'آپ کا پیغام', send: 'پیغام بھیجیں', namePlaceholder: 'آپ کا مکمل نام', emailPlaceholder: 'you@example.com', select: 'منتخب کریں',
      wishes: 'کن تقریبات میں شرکت کریں گے؟ اپنی دعائیں بھی لکھیے…', yes: 'جی ہاں، شرکت کروں گا / گی', no: 'معذرت، شرکت نہیں کر سکوں گا / گی',
      love: 'محبتوں کے ساتھ', lang: 'English', langAria: 'Read in English', musicOn: 'موسیقی بند کریں', musicOff: 'موسیقی چلائیں',
      waOpen: 'واٹس ایپ میں آپ کا جواب لکھا ہوا ہے۔ وہاں بھیجیں دبائیں۔', mailOpen: 'آپ کی ای میل تیار ہے۔ اپنی میل ایپ سے بھیجیں۔'
    }
  };

  /* ---------- Small helpers ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const br = s => esc(s).replace(/\n/g, '<br>');
  const oneLine = s => String(s || '').replace(/\s*\n\s*/g, ' ');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const f1 = n => Math.round(n * 10) / 10;
  const mapHref = ev => ev.mapsUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(ev.mapsQuery || '');
  const fullName = (d, who) => d[who + 'Full'] || d[who];
  const typedName = (name, locale) => locale === 'ur' ? `<span class="ch whole">${esc(name)}</span>`
    : name.split(' ').map(w => `<span class="w">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join('')}</span>`).join(' ');
  const timeText = rows => rows.length === 1 ? esc(rows[0][1]) : rows.map(r => `<span><em>${esc(r[0])}</em> ${esc(r[1])}</span>`).join('');

  /* ---------- Artwork (all drawn as SVG, so it stays sharp and needs no image licences) ---------- */
  const icons = {
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    nav: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5 3.5 10.6l7.2 2.7 2.7 7.2z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5s-7-6.3-7-11.8a7 7 0 0 1 14 0c0 5.5-7 11.8-7 11.8z"/><circle cx="12" cy="9.7" r="2.6"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6"/></svg>',
    hand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 12.5V4.6a1.6 1.6 0 0 1 3.2 0v6.2M12.2 10V8.9a1.6 1.6 0 0 1 3.2 0V11M15.4 10.4a1.6 1.6 0 0 1 3.2 0v4.3a6.6 6.6 0 0 1-6.6 6.6h-1.1a5.4 5.4 0 0 1-4.3-2.1l-2.9-3.8a1.5 1.5 0 0 1 2.3-1.9L9 16"/></svg>',
  };

  // Monogram: a ring, a crescent and the couple's initials. `draw` adds path lengths for the line-drawing intro.
  function monogram(initials, extra = '') {
    const [a, b] = initials || ['A', 'A'];
    return `<svg class="mono ${extra}" viewBox="0 0 100 100" aria-hidden="true">
      <circle class="m-stroke" cx="50" cy="50" r="46" pathLength="1"/>
      <circle class="m-stroke thin" cx="50" cy="50" r="41.5" pathLength="1"/>
      <path class="m-stroke" pathLength="1" d="M56 15.5a8.5 8.5 0 1 1-9.2 12.6a7 7 0 1 0 9.2-12.6z"/>
      <path class="m-stroke" pathLength="1" d="M60.5 17.5l.9 2 2.1.3-1.6 1.4.5 2.1-1.9-1.1-1.9 1.1.5-2.1-1.6-1.4 2.1-.3z"/>
      <text class="m-letter" x="40" y="67">${esc(a)}</text><text class="m-letter" x="60" y="71">${esc(b)}</text>
      <path class="m-stroke" pathLength="1" d="M34 80.5h11M55 80.5h11M50 77.5l3 3-3 3-3-3z"/>
    </svg>`;
  }

  // Corner flourish for the book cover.
  const corner = cls => `<svg class="corner ${cls}" viewBox="0 0 40 40" aria-hidden="true"><path d="M2 38V2h36M7 33V7h26"/><path d="M12 7c0 6 4 9 9 9-3-2-4-5-3-8M7 12c6 0 9 4 9 9-2-3-5-4-8-3"/><circle cx="16.5" cy="16.5" r="1.6"/></svg>`;

  // Dappled branch shadows inside the hero arch (seeded so it never changes between loads).
  function archArt() {
    const r = rng(1412), stems = [], leaves = [], blooms = [];
    function branch(x, y, ang, len, w, depth) {
      const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      const cx = (x + x2) / 2 + (r() - .5) * len * .45, cy = (y + y2) / 2 + (r() - .5) * len * .45;
      stems.push(`<path d="M${f1(x)} ${f1(y)}Q${f1(cx)} ${f1(cy)} ${f1(x2)} ${f1(y2)}" stroke-width="${f1(w)}"/>`);
      const nLeaves = depth < 2 ? 2 : 4;
      for (let k = 0; k < nLeaves; k++) {
        const t = .3 + r() * .7, lx = x + (x2 - x) * t + (r() - .5) * 18, ly = y + (y2 - y) * t + (r() - .5) * 18;
        leaves.push(`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(5 + r() * 8)}" ry="${f1(2.6 + r() * 3.4)}" transform="rotate(${Math.round(r() * 180)} ${f1(lx)} ${f1(ly)})"/>`);
      }
      if (r() < .35) blooms.push(`<circle cx="${f1(x2 + (r() - .5) * 20)}" cy="${f1(y2 + (r() - .5) * 20)}" r="${f1(4 + r() * 7)}"/>`);
      if (depth >= 4 || len < 16) {
        for (let k = 0; k < 6; k++) { const lx = x2 + (r() - .5) * 34, ly = y2 + (r() - .5) * 30; leaves.push(`<ellipse cx="${f1(lx)}" cy="${f1(ly)}" rx="${f1(6 + r() * 9)}" ry="${f1(3 + r() * 4)}" transform="rotate(${Math.round(r() * 180)} ${f1(lx)} ${f1(ly)})"/>`); }
        return;
      }
      const n = r() < .45 ? 3 : 2;
      for (let i = 0; i < n; i++) branch(x2, y2, ang + (r() - .5) * 1.5, len * (.6 + r() * .18), w * .66, depth + 1);
    }
    branch(-14, 26, .16, 104, 7, 0); branch(374, 14, Math.PI - .2, 112, 7, 0);
    branch(170, -14, 1.38, 52, 5, 1); branch(70, -12, .72, 58, 5, 1); branch(292, -12, 2.25, 58, 5, 1);
    return `<svg viewBox="0 0 360 440" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <clipPath id="archClip"><path d="M0 440V178A180 178 0 0 1 360 178V440z"/></clipPath>
        <linearGradient id="archSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7c2c0"/><stop offset=".45" stop-color="#f4dcdb"/><stop offset="1" stop-color="#fdf3f3"/></linearGradient>
        <radialGradient id="archSun" cx=".72" cy=".2" r=".55"><stop offset="0" stop-color="#fff4e3" stop-opacity=".95"/><stop offset="1" stop-color="#fff4e3" stop-opacity="0"/></radialGradient>
        <filter id="archBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2.8"/></filter>
        <filter id="archBlur2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
      </defs>
      <g clip-path="url(#archClip)">
        <rect width="360" height="440" fill="url(#archSky)"/><rect width="360" height="440" fill="url(#archSun)"/>
        <g fill="#f2a7bc" opacity=".55" filter="url(#archBlur2)">${blooms.join('')}<circle cx="40" cy="120" r="34"/><circle cx="330" cy="200" r="26"/></g>
        <g filter="url(#archBlur)" opacity=".6"><g fill="none" stroke="#3f3036" stroke-linecap="round">${stems.join('')}</g><g fill="#3f3036">${leaves.join('')}</g></g>
      </g>
      <path d="M1 440V178A179 177 0 0 1 359 178V440" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
    </svg>`;
  }

  // Colourful scene at the top of each event card.
  const artMeta = { nikkah: { accent: '#1f8a73' }, baraat: { accent: '#e04a5f' }, valima: { accent: '#d9748f' } };
  function eventArt(kind, seed) {
    const r = rng(seed * 97 + 13), dots = n => Array.from({ length: n }, () => `<circle cx="${f1(r() * 300)}" cy="${f1(r() * 120)}" r="${f1(.6 + r() * 1.4)}" opacity="${f1(.35 + r() * .6)}"/>`).join('');
    const lantern = (x, len, s = 1) => `<g transform="translate(${x} 0)"><path d="M0 0V${len}" stroke="#f7d88b" stroke-width=".8"/><g transform="translate(0 ${len}) scale(${s})"><circle cy="18" r="22" fill="#ffd77a" opacity=".22"/><path d="M-4 0h8l3 6h-14z" fill="#e7b04a"/><path d="M-7 6c-6 9-4 18 1 24h12c5-6 7-15 1-24z" fill="#ffd36b"/><path d="M-6 30l2 5h8l2-5z" fill="#e7b04a"/></g></g>`;
    if (kind === 'baraat') {
      const garland = (y0, sag, c1, c2) => { let s = ''; for (let i = 0; i <= 24; i++) { const t = i / 24, x = t * 300, y = y0 + Math.sin(t * Math.PI) * sag; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5.2" fill="${i % 2 ? c1 : c2}"/>`; } return s; };
      let lights = ''; for (let i = 0; i <= 18; i++) { const t = i / 18, x = t * 300, y = 74 + Math.sin(t * Math.PI) * 26; lights += `<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="#fff3b0" opacity=".25"/><circle cx="${f1(x)}" cy="${f1(y)}" r="1.8" fill="#fff6cf"/>`; }
      let toran = ''; for (let i = 0; i < 15; i++) toran += `<path d="M${i * 20} 0h20l-10 16z" fill="${['#ffb703', '#fb8500', '#ffd166'][i % 3]}"/>`;
      return `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bg-b${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b3123e"/><stop offset=".55" stop-color="#ea4a4f"/><stop offset="1" stop-color="#ffb26b"/></linearGradient></defs>
        <rect width="300" height="200" fill="url(#bg-b${seed})"/><g fill="#ffe6a8">${dots(26)}</g>
        <path d="M95 200V122a55 55 0 0 1 110 0V200z" fill="#7d0a2e" opacity=".55"/><path d="M110 200V126a40 40 0 0 1 80 0V200z" fill="#ffcf70" opacity=".9"/><path d="M120 200V130a30 30 0 0 1 60 0V200z" fill="#ffe7a3"/>
        <path d="M150 104l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#fff6d6"/>
        ${lights}<g>${garland(18, 30, '#ff9f1c', '#ffd23f')}${garland(6, 52, '#ff7b00', '#ffbf00')}</g>${toran}
      </svg>`;
    }
    if (kind === 'valima') {
      let strands = ''; for (let i = 0; i < 9; i++) { const x = 20 + i * 32.5, len = 30 + r() * 60; strands += `<path d="M${f1(x)} 0V${f1(len)}" stroke="#fff" stroke-opacity=".7" stroke-width=".7"/>`; for (let k = 8; k < len; k += 9) strands += `<circle cx="${f1(x)}" cy="${f1(k)}" r="${f1(2.4 + r() * 1.6)}" fill="${k % 2 ? '#fff' : '#ffd2de'}"/>`; }
      return `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bg-v${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e57c9b"/><stop offset=".6" stop-color="#f6b8c9"/><stop offset="1" stop-color="#fde4ea"/></linearGradient></defs>
        <rect width="300" height="200" fill="url(#bg-v${seed})"/><g fill="#fff">${dots(22)}</g>${strands}
        <g transform="translate(150 60)" fill="none" stroke="#f6d88d" stroke-width="1.4"><path d="M0-60V-8"/><path d="M-46 6c10 18 82 18 92 0M-30 22c8 12 52 12 60 0"/><path d="M-46 6L0-8 46 6M-30 22L0 6l30 16"/></g>
        <g fill="#fff6d8">${[-46, -23, 0, 23, 46].map(x => `<path d="M${150 + x} ${66 + Math.abs(x) * -.05}l2.5 6-2.5 6-2.5-6z"/>`).join('')}</g>
        <g transform="translate(150 196)"><ellipse rx="92" ry="20" fill="#fff" opacity=".6"/><circle cx="-34" cy="-18" r="12" fill="#ff8fab"/><circle cx="-18" cy="-24" r="10" fill="#ffc2d1"/><circle cx="0" cy="-20" r="13" fill="#ff6b8f"/><circle cx="20" cy="-24" r="10" fill="#ffc2d1"/><circle cx="36" cy="-17" r="12" fill="#ff8fab"/></g>
      </svg>`;
    }
    // nikkah
    return `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="bg-n${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b4f48"/><stop offset=".55" stop-color="#1c8a72"/><stop offset="1" stop-color="#a9dcc6"/></linearGradient><radialGradient id="glow-n${seed}" cx=".5" cy=".75" r=".5"><stop offset="0" stop-color="#ffe6a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/></radialGradient></defs>
      <rect width="300" height="200" fill="url(#bg-n${seed})"/><rect width="300" height="200" fill="url(#glow-n${seed})"/><g fill="#fff6d6">${dots(34)}</g>
      <path d="M236 30a15 15 0 1 1-16 22a12 12 0 1 0 16-22z" fill="#ffe08a"/>
      ${lantern(40, 26, .9)}${lantern(78, 52, .75)}${lantern(262, 40, .85)}
      <g fill="#ffe3a0" opacity=".95" transform="translate(150 200)">
        <rect x="-62" y="-46" width="124" height="46"/><path d="M-42-46c-2-34 20-52 42-60 22 8 44 26 42 60z"/><path d="M0-108v-10" stroke="#ffe3a0" stroke-width="2"/>
        <rect x="-96" y="-104" width="10" height="104"/><path d="M-98-104h14l-7-16z"/><rect x="86" y="-104" width="10" height="104"/><path d="M84-104h14l-7-16z"/>
        <path d="M-82-30c0-14 10-22 20-24v54h-20zM82-30c0-14-10-22-20-24v54h20z"/>
        <g fill="#0f5a50" opacity=".7"><path d="M-8 0v-22a8 8 0 0 1 16 0V0z"/><path d="M-36-8v-16a5 5 0 0 1 10 0v16zM26-8v-16a5 5 0 0 1 10 0v16z"/></g>
      </g>
    </svg>`;
  }

  const rings = `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="ringGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#f2c45a"/><stop offset="1" stop-color="#b07a1c"/></linearGradient></defs>
    <g class="ring-l"><circle cx="40" cy="58" r="18" fill="none" stroke="url(#ringGold)" stroke-width="5"/></g>
    <g class="ring-r"><circle cx="60" cy="58" r="18" fill="none" stroke="url(#ringGold)" stroke-width="5"/><path d="M60 31l6 5-6 6-6-6z" fill="#fff" stroke="#f6d78a" stroke-width="1"/></g>
    <path class="spark s1" d="M20 22l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#fff"/><path class="spark s2" d="M82 26l1.2 3.2 3.2 1.2-3.2 1.2-1.2 3.2-1.2-3.2-3.2-1.2 3.2-1.2z" fill="#fff"/>
  </svg>`;

  const tassel = `<svg viewBox="0 0 30 84" aria-hidden="true"><path d="M15 0v22" stroke="#7d1236" stroke-width="1.2"/><circle cx="15" cy="27.5" r="6.2" fill="#8e1440"/><circle cx="13" cy="25.5" r="2" fill="#fff" opacity=".45"/>
    <rect x="10" y="33" width="10" height="5" rx="1.5" fill="#e2ae4a"/><g stroke="#7d1236" stroke-width="1.3" stroke-linecap="round"><path d="M11 38l-2 40M13 38l-1 42M15 38v43M17 38l1 42M19 38l2 40"/></g></svg>`;

  /* ---------- Section templates ---------- */
  function coverHTML(config, locale, single = -1) {
    const d = config[locale], l = labels[locale], r = rng(9);
    const sparkles = Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2 + r() * .4, rad = 34 + r() * 14; return `<i style="left:${f1(50 + Math.cos(a) * rad)}%;top:${f1(44 + Math.sin(a) * rad * .62)}%;animation-delay:${f1(r() * 3)}s;transform:scale(${f1(.5 + r() * .9)})"></i>`; }).join('');
    const leaf = n => `<div class="book-leaf ${n}"><div class="leaf-front"></div><div class="leaf-back"></div></div>`;
    return `<div class="cover-glow" aria-hidden="true"></div><div class="cover-sparkles" aria-hidden="true">${sparkles}</div>
    <div class="cover-stage">
      <div class="book" id="book" role="button" tabindex="0" aria-label="${esc(l.openBook)}">
        <div class="book-pages"></div>
        <div class="book-inner">${monogram(config.initials, 'faint')}</div>
        ${leaf('l2')}${leaf('l1')}
        <div class="book-front">
          <div class="bf-face">
            <div class="bf-frame"></div>${corner('tl')}${corner('tr')}${corner('bl')}${corner('br')}
            <div class="bf-mono">${monogram(config.initials)}</div>
            <p class="bf-names"><span>${esc(fullName(d, 'groom'))}</span><em>${esc(l.amp)}</em><span>${esc(fullName(d, 'bride'))}</span></p>
            <p class="bf-sub">${esc(single >= 0 ? l.invitation(d.events[single].name) : d.coverSubtitle)}</p>
          </div>
          <div class="bf-back"></div>
        </div>
      </div>
      <button class="tap" id="tap" aria-label="${esc(l.openBook)}"><span></span></button>
      <p class="eyebrow tap-label">${esc(l.tap)}</p>
    </div>
    <div class="veil" aria-hidden="true">${monogram(config.initials, 'draw')}</div>`;
  }

  function heroHTML(config, locale) {
    const d = config[locale], l = labels[locale];
    return `<section class="hero" id="hero" aria-label="${esc(fullName(d, 'groom'))} &amp; ${esc(fullName(d, 'bride'))}">
      <div class="arch" data-in>${archArt()}</div>
      <div class="hero-inner">
        <div class="mono-badge" data-in>${monogram(config.initials)}</div>
        ${config.bismillah ? `<p class="bismillah" lang="ar" dir="rtl" data-in>${esc(config.bismillah)}</p>` : ''}
        <p class="eyebrow" data-in>${esc(d.together)}</p>
        <h1 class="couple">
          <span class="name"><span class="sr">${esc(fullName(d, 'groom'))}</span><span aria-hidden="true">${typedName(fullName(d, 'groom'), locale)}</span></span>
          <span class="relation" data-in>${esc(d.groomRelation)}</span>
          <span class="parents" data-in>${esc(d.groomParents)}</span>
          <span class="amp" data-in>&amp;</span>
          <span class="name"><span class="sr">${esc(fullName(d, 'bride'))}</span><span aria-hidden="true">${typedName(fullName(d, 'bride'), locale)}</span></span>
          <span class="relation" data-in>${esc(d.brideRelation)}</span>
          <span class="parents" data-in>${esc(d.brideParents)}</span>
        </h1>
        <p class="request" data-in>${br(d.request)}</p>
      </div>
      <a class="scroll-cue" href="#date" data-in><span class="eyebrow">${esc(l.scroll)}</span>${icons.chevron}</a>
    </section>`;
  }

  // Indices of the events that get their own pull-to-reveal block.
  const revealList = (config, single = -1) => { if (single >= 0) return [single]; const ids = config.revealEvents || [config.events[0].id]; return ids.map(id => config.events.findIndex(e => e.id === id)).filter(i => i >= 0); };

  function dateHTML(config, locale, st, single = -1) {
    const d = config[locale], l = labels[locale];
    const blocks = revealList(config, single).map(i => {
      const e = d.events[i], parts = e.date.split(' '), open = !!st.revealed[i];
      const line = [...e.rows.map(r => r[1]), e.venue].join(' · ');
      return `<div class="reveal-block${open ? ' open' : ''}" data-i="${i}">
        <h3 class="rv-name" data-reveal>${esc(e.name)}</h3>
        <div class="reveal-wrap" data-reveal>
          <div class="rod"></div>
          <div class="paper" style="height:${open ? 'auto' : '0px'}"><div class="paper-inner">
            <div class="p-mono">${monogram(config.initials)}</div>
            <p class="p-weekday">${esc(e.weekday)}</p>
            <p class="p-day">${esc(parts[0])}</p>
            <p class="p-month">${esc(parts[1] || '')}</p>
            <p class="p-year">${esc(parts.slice(2).join(' '))}</p>
            <p class="p-line">${esc(line)}</p>
          </div></div>
          <div class="rod rod-bottom"></div>
          <button class="tassel" type="button" aria-label="${esc(l.pullAria(e.name))}" aria-expanded="${open}">${tassel}</button>
          <div class="hand" aria-hidden="true">${icons.hand}</div>
        </div>
        <div class="after">
          <p class="see-you">${esc(l.seeYou(e.weekday, e.date))}</p>
          <div class="countdown" role="timer" aria-live="off">${[0, 1, 2, 3].map(u => `${u ? '<i class="cd-sep">·</i>' : ''}<span class="cd"><b>00</b><small>${esc(l.units[u])}</small></span>`).join('')}</div>
          <div class="rv-actions">
            <button class="pill add-cal" type="button">${icons.calendar}<span>${esc(l.addCal)}</span></button>
            ${single >= 0 ? `<a class="pill loc-btn" href="${esc(mapHref(config.events[i]))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.mapOf(e.venue))}">${icons.pin}<span>${esc(l.viewLocation)}</span></a>` : ''}
          </div>
        </div>
      </div>`;
    }).join('');
    return `<section class="section date" id="date">
      <p class="eyebrow" data-reveal>${esc(single >= 0 ? l.saveDateOne : l.saveDate)}</p>
      <h2 class="title" data-reveal>${esc(l.pull)}</h2>
      ${blocks}
    </section>`;
  }

  function festHTML(config, locale, list) {
    if (!list.length) return '';
    const d = config[locale], l = labels[locale];
    const cards = list.map((i, k) => {
      const ev = config.events[i], e = d.events[i], accent = (artMeta[ev.art] || artMeta.nikkah).accent;
      return `<article class="ev-card" data-k="${k}" style="--accent:${accent}" aria-label="${esc(e.name)}">
        <div class="ev-art">${eventArt(ev.art, k + 1)}</div>
        <div class="ev-emoji" aria-hidden="true">${esc(ev.emoji || '✨')}</div>
        <div class="ev-body">
          <h3 class="ev-name">${esc(e.name)}</h3>
          <p class="ev-date">${esc(e.weekday)} · ${esc(e.date)}</p>
          <p class="ev-times">${timeText(e.rows)}</p>
          <a class="ev-row" href="${esc(mapHref(ev))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.mapOf(e.venue))}">
            <span class="swatch">${icons.pin}</span><span><b>${esc(e.venue)}</b><small>${esc(oneLine(e.address))}</small></span>
          </a>
        </div>
      </article>`;
    }).join('');
    const multi = list.length > 1;
    return `<section class="section fest" id="festivities">
      <p class="eyebrow" data-reveal>${esc(l.swipeThrough)}</p>
      <h2 class="title" data-reveal>${esc(l.festivities)}</h2>
      <div class="carousel${multi ? '' : ' single'}" id="carousel" tabindex="0" role="region" aria-roledescription="carousel" aria-label="${esc(l.festivities)}" data-reveal>
        <div class="track">${cards}</div>
        ${multi ? `<button class="car-nav prev" type="button" aria-label="${esc(l.prev)}">${icons.left}</button><button class="car-nav next" type="button" aria-label="${esc(l.next)}">${icons.right}</button>` : ''}
      </div>
      ${multi ? `<div class="dots" id="dots">${list.map((i, k) => `<button type="button" data-k="${k}" aria-label="${esc(l.showEvent(d.events[i].name))}"></button>`).join('')}</div><p class="eyebrow hint">${esc(l.swipeAll)}</p>` : ''}
    </section>`;
  }

  function receptionHTML(config, locale, i) {
    if (i < 0) return '';
    const d = config[locale], l = labels[locale], e = d.events[i], ev = config.events[i];
    const sparkles = Array.from({ length: 9 }, (_, k) => { const r = rng(k + 5); return `<i style="left:${Math.round(8 + r() * 84)}%;top:${Math.round(6 + r() * 88)}%;animation-delay:${f1(r() * 3)}s;transform:scale(${f1(.5 + r() * .8)})"></i>`; }).join('');
    return `<section class="section reception" id="reception">
      <div class="rcard" data-reveal="tilt">
        <div class="r-sparkles" aria-hidden="true">${sparkles}</div>
        <p class="r-eyebrow">${esc(l.invitedTo)}</p>
        <h2 class="r-title">${esc(l.reception(e.name))}</h2>
        <div class="r-icon">${rings}</div>
        <p class="r-date">${esc(e.weekday)}, ${esc(e.date)}</p>
        <p class="r-meta">${esc(e.venue)}</p>
        <p class="r-meta soft">${esc(oneLine(e.address))}</p>
        <a class="r-pill" href="${esc(mapHref(ev))}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.mapOf(e.venue))}">${e.rows.map(r => `${esc(r[0])} ${esc(r[1])}`).join(' &nbsp;·&nbsp; ')}</a>
      </div>
    </section>`;
  }

  function storyHTML(config, locale) {
    const items = config.story || [];
    if (!items.length) return '';
    const l = labels[locale];
    return `<section class="section story" id="story">
      <p class="eyebrow" data-reveal>${esc(l.storyEyebrow)}</p>
      <h2 class="title" data-reveal>${esc(l.story)}</h2>
      <div class="stack" id="stack" tabindex="0" role="region" aria-label="${esc(l.story)}" data-reveal>
        ${items.map((s, k) => { const cap = s.caption ? (typeof s.caption === 'string' ? s.caption : (s.caption[locale] || s.caption.en || '')) : ''; return `<figure class="photo" data-k="${k}"><img src="${esc(s.src)}" alt="${esc(cap)}" draggable="false" loading="lazy">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`; }).join('')}
      </div>
      <div class="dots" id="storyDots">${items.map((_, k) => `<button type="button" data-k="${k}" aria-label="${k + 1}"></button>`).join('')}</div>
      <p class="eyebrow hint">${esc(l.swipeStory)}</p>
    </section>`;
  }

  function reachHTML(config, locale, st) {
    const d = config[locale], l = labels[locale];
    const tabs = config.events.length > 1 ? `<div class="venue-tabs" role="tablist" aria-label="${esc(l.reach)}">${d.events.map((e, i) => `<button type="button" role="tab" data-v="${i}" aria-selected="${i === st.venue}">${esc(e.name)}</button>`).join('')}</div>` : '';
    return `<section class="section reach" id="reach">
      <p class="eyebrow" data-reveal>${esc(l.location)}</p>
      <h2 class="title" data-reveal>${esc(l.reach)}</h2>
      ${tabs}
      <div class="route" id="route" role="tabpanel">
        <svg viewBox="0 0 320 170" aria-hidden="true">
          <defs><mask id="routeMask" maskUnits="userSpaceOnUse"><path class="route-reveal" pathLength="1" d="M34 128C80 102 118 132 170 116S250 82 268 54"/></mask></defs>
          <path class="route-dash" mask="url(#routeMask)" d="M34 128C80 102 118 132 170 116S250 82 268 54"/>
          <circle class="route-start" cx="34" cy="128" r="4"/>
          <text class="route-label" id="routeLabel" x="34" y="150"></text>
          <g class="route-pin"><ellipse class="pulse" cx="270" cy="55" rx="9" ry="3.2"/><path d="M270 54s-12-10.5-12-19.5a12 12 0 0 1 24 0c0 9-12 19.5-12 19.5z"/><circle cx="270" cy="34.5" r="4.2" fill="#fff"/></g>
        </svg>
      </div>
      <h3 class="venue-name" id="venueName"></h3>
      <p class="venue-addr" id="venueAddr"></p>
      <div class="actions">
        <a class="btn-primary" id="directions" target="_blank" rel="noopener noreferrer">${icons.nav}<span>${esc(l.directions)}</span></a>
        <button class="btn-ghost" id="copyAddr" type="button">${icons.copy}<span>${esc(l.copy)}</span></button>
      </div>
    </section>`;
  }

  function rsvpHTML(config, locale) {
    const l = labels[locale];
    return `<section class="section rsvp" id="rsvp">
      <p class="eyebrow" data-reveal>${esc(l.rsvpEyebrow)}</p>
      <h2 class="title" data-reveal>${esc(l.message)}</h2>
      <form id="formInner" class="rsvp-form" data-reveal novalidate>
        <label><span>${esc(l.name)}</span><input name="name" required maxlength="100" autocomplete="name" placeholder="${esc(l.namePlaceholder)}"></label>
        <label><span>${esc(l.email)}</span><input name="email" type="email" required autocomplete="email" placeholder="${esc(l.emailPlaceholder)}" dir="ltr"></label>
        <label><span>${esc(l.attend)}</span><select name="attending" required><option value="">${esc(l.select)}</option><option value="yes">${esc(l.yes)}</option><option value="no">${esc(l.no)}</option></select></label>
        <label><span>${esc(l.note)}</span><textarea name="message" maxlength="2000" rows="3" placeholder="${esc(l.wishes)}"></textarea></label>
        <button class="btn-primary wide" id="submit" type="submit"><span>${esc(l.send)}</span></button>
      </form>
    </section>`;
  }

  function closingHTML(config, locale, single = -1) {
    const d = config[locale], l = labels[locale];
    return `<footer class="closing" data-reveal>
      <div class="mono-badge">${monogram(config.initials)}</div>
      ${single >= 0 ? (d.blessingOne ? `<p class="blessing">${br(d.blessingOne.replace('{event}', d.events[single].name))}</p>` : '') : `<p class="blessing">${br(d.blessing)}</p>`}
      <p class="love">${esc(l.love)}</p>
      ${d.closingFrom && d.closingFrom.length ? `<p class="couple-sign from">${d.closingFrom.map(n => `<span>${esc(n)}</span>`).join(`<em>${esc(labels[locale].amp)}</em>`)}</p>`
        : `<p class="couple-sign"><span>${esc(fullName(d, 'groom'))}</span><em>${esc(labels[locale].amp)}</em><span>${esc(fullName(d, 'bride'))}</span></p>`}
      <p class="closing-line">${esc(d.closing)}</p>
    </footer>`;
  }

  /* ---------- Ambient petals ---------- */
  function startPetals(canvas, reduced) {
    const ctx = canvas.getContext('2d'), r = rng(77);
    const sprites = [['#f7b3c6', '#fde2ea', 0], ['#f39ab4', '#fcd3df', 0], ['#f7c1cf', '#fff0f4', 3], ['#eea0b8', '#fbd6e1', 5]].map(([a, b, blur]) => {
      const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
      if (blur && 'filter' in g) g.filter = `blur(${blur}px)`;
      g.translate(32, 32); const grad = g.createRadialGradient(-4, -6, 2, 0, 0, 22); grad.addColorStop(0, b); grad.addColorStop(1, a); g.fillStyle = grad;
      g.beginPath(); g.moveTo(0, -18); g.bezierCurveTo(14, -14, 16, 8, 0, 18); g.bezierCurveTo(-16, 8, -14, -14, 0, -18); g.fill();
      g.globalAlpha = .35; g.strokeStyle = '#fff'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -14); g.quadraticCurveTo(3, 0, 0, 14); g.stroke(); return c;
    });
    let W = 0, H = 0, dpr = 1, items = [], last = performance.now(), running = true;
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      const n = W < 600 ? 22 : 34;
      while (items.length < n) items.push({ x: r() * W, y: r() * H, s: 9 + r() * 13, v: 22 + r() * 30, sway: 12 + r() * 26, f: .3 + r() * .7, p: r() * 6.3, rot: r() * 6.3, vr: (r() - .5) * 1.6, k: Math.floor(r() * 4), a: .6 + r() * .38 });
      items.length = n;
    }
    function draw(t, dt) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      for (const it of items) {
        const k = reduced ? .3 : 1; it.y += it.v * dt * k; it.rot += it.vr * dt * k; if (it.y > H + 30) { it.y = -30; it.x = Math.random() * W; }
        const x = it.x + Math.sin(t * it.f * (reduced ? .4 : 1) + it.p) * it.sway;
        ctx.save(); ctx.globalAlpha = it.a; ctx.translate(x, it.y); ctx.rotate(it.rot); ctx.scale(1, .6 + .4 * Math.abs(Math.sin(t * it.f * 1.3 + it.p)));
        ctx.drawImage(sprites[it.k], -it.s, -it.s, it.s * 2, it.s * 2); ctx.restore();
      }
    }
    function loop(now) { if (!running) return; const dt = Math.min(.05, (now - last) / 1000); last = now; draw(now / 1000, dt); requestAnimationFrame(loop); }
    size(); addEventListener('resize', size);
    document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { last = performance.now(); requestAnimationFrame(loop); } });
    requestAnimationFrame(loop);
  }

  /* ---------- Confetti burst ---------- */
  function makeConfetti(canvas) {
    const ctx = canvas.getContext('2d'); let parts = [], raf = 0, last = 0, dpr = 1;
    const colors = ['#7d0b35', '#b8124f', '#e2ae4a', '#f7d27a', '#f4a6bd', '#fde3ea'];
    function size() { dpr = Math.min(2, window.devicePixelRatio || 1); canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr); }
    size(); addEventListener('resize', size);
    function step(now) {
      const dt = Math.min(.04, (now - last) / 1000); last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter(p => (p.life -= dt) > 0);
      for (const p of parts) {
        p.vy += 520 * dt; p.vx *= Math.pow(.35, dt); p.vy *= Math.pow(.55, dt); p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        ctx.save(); ctx.globalAlpha = clamp(p.life / .8, 0, 1); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, Math.cos(p.r * 2.3)); ctx.fillStyle = p.c;
        if (p.petal) { ctx.beginPath(); ctx.ellipse(0, 0, p.s * .6, p.s, 0, 0, 7); ctx.fill(); } else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
        ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(step); else { ctx.clearRect(0, 0, innerWidth, innerHeight); raf = 0; }
    }
    return (x, y, n = 130) => {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.25, sp = 260 + Math.random() * 520;
        parts.push({ x: x + (Math.random() - .5) * 60, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: Math.random() * 6, vr: (Math.random() - .5) * 12, s: 5 + Math.random() * 6, c: colors[i % colors.length], petal: i % 3 === 0, life: 2 + Math.random() * 1.4 });
      }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
  }

  /* ---------- Calendar ---------- */
  const calStamp = s => new Date(s).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  // A Google Calendar link opens in any browser, including the in-app browsers of WhatsApp and Instagram, which block file downloads.
  function googleCalUrl(config, i) {
    const d = config.en, ev = config.events[i], e = d.events[i], end = ev.end || new Date(new Date(ev.start).getTime() + 3 * 3600e3).toISOString();
    const q = new URLSearchParams({ action: 'TEMPLATE', text: `${e.name} · ${d.groom} & ${d.bride}`, dates: `${calStamp(ev.start)}/${calStamp(end)}`,
      details: e.rows.map(r => r.join(': ')).join('\n') + '\n\n' + mapHref(ev), location: `${e.venue}, ${oneLine(e.address)}` });
    if (config.timeZone) q.set('ctz', config.timeZone);
    return 'https://calendar.google.com/calendar/render?' + q.toString();
  }
  function icsFile(config, only) {
    const d = config.en, stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const utc = s => new Date(s).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const txt = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
    const fold = line => { const out = []; let s = line; while (s.length > 74) { out.push(s.slice(0, 74)); s = ' ' + s.slice(74); } out.push(s); return out.join('\r\n'); };
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    config.events.forEach((ev, i) => {
      if (!ev.start || (only && !only.includes(i))) return;
      const e = d.events[i], end = ev.end || new Date(new Date(ev.start).getTime() + 3 * 3600e3).toISOString();
      lines.push('BEGIN:VEVENT', `UID:${ev.id}-${utc(ev.start)}@wedding-invitation`, `DTSTAMP:${stamp}`, `DTSTART:${utc(ev.start)}`, `DTEND:${utc(end)}`,
        `SUMMARY:${txt(`${e.name} · ${d.groom} & ${d.bride}`)}`, `LOCATION:${txt(`${e.venue}, ${oneLine(e.address)}`)}`,
        `DESCRIPTION:${txt(e.rows.map(r => r.join(': ')).join('\n') + '\n' + mapHref(ev))}`, 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.map(fold).join('\r\n') + '\r\n';
  }

  /* ---------- The card ---------- */
  function mount(config, opts = {}) {
    const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const card = $('#card'), cover = $('#cover'), html = document.documentElement;
    // Which invitation this page is: the full one, or a single event (nikkah.html / baraat.html, or ?invite=<id>).
    const inviteId = config.invite || opts.invite || new URLSearchParams(location.search).get('invite') || root.INVITE_VARIANT || '';
    const single = config.events.findIndex(e => e.id === inviteId);
    const featured = config.events.findIndex(e => e.featured);
    const festList = config.events.map((_, i) => i).filter(i => i !== featured);
    const st = { locale: 'en', opened: false, introDone: false, revealed: {}, car: 0, story: 0, venue: 0 };
    const confetti = makeConfetti($('#confetti'));
    const audio = $('#audio'), hasAudio = !!config.audio;
    let observer = null;

    function toast(s) { const t = $('#toast'); t.textContent = s; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 3800); }

    /* Rendering */
    function renderCard() {
      const L = st.locale, form = $('#formInner'), saved = form ? Object.fromEntries(new FormData(form)) : null;
      card.lang = L === 'ur' ? 'ur' : 'en'; card.dir = L === 'ur' ? 'rtl' : 'ltr';
      card.innerHTML = single >= 0
        ? heroHTML(config, L) + dateHTML(config, L, st, single) + closingHTML(config, L, single)
        : heroHTML(config, L) + dateHTML(config, L, st) + festHTML(config, L, festList) + receptionHTML(config, L, featured) + storyHTML(config, L) + reachHTML(config, L, st) + rsvpHTML(config, L) + closingHTML(config, L);
      if (saved) { const f = $('#formInner'); for (const [k, v] of Object.entries(saved)) if (f.elements[k]) f.elements[k].value = v; }
      bindDate(); bindCarousel(); bindStory(); bindReach(); bindForm(); observe(); tickCountdown();
      if (st.introDone) finishHero(); else if (st.opened) playHero();
      const lb = $('#language'); lb.textContent = labels[L].lang; lb.setAttribute('aria-label', labels[L].langAria); lb.lang = L === 'en' ? 'ur' : 'en';
      updateMusic();
    }
    function renderCover() { cover.innerHTML = coverHTML(config, st.locale, single); cover.dir = st.locale === 'ur' ? 'rtl' : 'ltr'; bindCover(); }

    /* Cover → book opening → monogram → hero */
    function bindCover() {
      const go = e => { if (e) e.preventDefault(); openBook(); };
      $('#book').addEventListener('click', go); $('#tap').addEventListener('click', go);
      $('#book').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
    }
    async function openBook() {
      if (st.opened) return; st.opened = true; play();
      // With Reduce Motion on, the book still opens; only the large zoom becomes a fade.
      if (reduced) cover.classList.add('soft');
      cover.classList.add('opening'); await sleep(1950);
      cover.classList.add('zoom'); await sleep(650);
      cover.classList.add('veil-on'); await sleep(1900);
      html.classList.remove('locked'); scrollTo(0, 0); playHero();
      cover.classList.add('gone'); await sleep(900); cover.hidden = true;
    }

    /* Hero: elements arrive one by one and the names are typed out */
    function showIn(el) { if (el) el.classList.add('in'); }
    async function typeName(el) {
      // Letters are already laid out (so long names wrap in place); they are revealed one by one behind a caret.
      const chs = $$('.ch', el);
      if (st.locale === 'ur') { chs.forEach(c => c.classList.add('on')); await sleep(700); return; }
      el.classList.add('typing');
      for (let i = 0; i < chs.length; i++) { if (i) chs[i - 1].classList.remove('cur'); chs[i].classList.add('on', 'cur'); await sleep(95 + Math.random() * 45); }
      await sleep(260); el.classList.remove('typing'); chs.forEach(c => c.classList.remove('cur'));
    }
    async function playHero() {
      const hero = $('#hero'); if (!hero || hero.dataset.playing) return; hero.dataset.playing = '1';
      const token = hero, alive = () => token.isConnected;
      const ins = $$('[data-in]', hero), names = $$('.name', hero), by = c => ins.filter(e => e.classList.contains(c));
      showIn(by('arch')[0]); await sleep(350);
      for (const el of ins.filter(e => e.matches('.mono-badge,.bismillah,.eyebrow'))) { showIn(el); await sleep(260); }
      if (!alive()) return; await typeName(names[0]); if (!alive()) return;
      by('relation').slice(0, 1).concat(by('parents').slice(0, 1)).forEach(showIn); await sleep(380);
      showIn(by('amp')[0]); await sleep(380);
      await typeName(names[1]); if (!alive()) return;
      by('relation').slice(1).concat(by('parents').slice(1)).forEach(showIn); await sleep(420);
      showIn(by('request')[0]); await sleep(600); showIn(by('scroll-cue')[0]);
      st.introDone = true; hero.classList.add('done');
    }
    function finishHero() {
      const hero = $('#hero'); hero.classList.add('done'); hero.dataset.playing = '1';
      $$('.name .ch', hero).forEach(c => c.classList.add('on'));
      st.introDone = true;
    }

    /* Pull to reveal: one scroll per event block */
    function bindDate() { $$('.reveal-block').forEach(bindReveal); }
    function bindReveal(block) {
      const i = +block.dataset.i, paper = $('.paper', block), inner = $('.paper-inner', paper), tasselBtn = $('.tassel', block), rod = $('.rod-bottom', block);
      let h = st.revealed[i] ? inner.offsetHeight : 0, drag = null, suppress = false;
      const set = (v, anim) => { paper.classList.toggle('anim', !!anim); paper.style.height = v + 'px'; };
      function reveal(silent) {
        if (st.revealed[i]) return; st.revealed[i] = true; const H = inner.offsetHeight; h = H;
        block.classList.add('open'); tasselBtn.setAttribute('aria-expanded', 'true'); set(H, true);
        const done = () => { if (st.revealed[i]) paper.style.height = 'auto'; };
        paper.addEventListener('transitionend', done, { once: true }); setTimeout(done, 1100);
        if (!silent) setTimeout(() => { const b = paper.getBoundingClientRect(); confetti(b.left + b.width / 2, b.top + Math.min(b.height, H) * .45); }, 380);
      }
      const down = e => {
        if (st.revealed[i] || (e.button && e.button !== 0)) return;
        drag = { y: e.clientY, h0: h, moved: false, id: e.pointerId }; e.currentTarget.setPointerCapture(e.pointerId); block.classList.add('pulling');
      };
      const move = e => {
        if (!drag || e.pointerId !== drag.id) return; const dy = e.clientY - drag.y;
        if (Math.abs(dy) > 4) drag.moved = true;
        h = clamp(drag.h0 + dy, 0, inner.offsetHeight); set(h, false);
      };
      const up = e => {
        if (!drag || e.pointerId !== drag.id) return; const moved = drag.moved; drag = null; block.classList.remove('pulling');
        suppress = true; setTimeout(() => { suppress = false; }, 50);
        if (!moved || h > inner.offsetHeight * .28) reveal(); else { h = 0; set(0, true); }
      };
      for (const el of [tasselBtn, rod]) { el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }
      tasselBtn.addEventListener('click', () => { if (!suppress) reveal(); });
      $('.add-cal', block).addEventListener('click', () => openCalendar(i));
      // Guests who scroll straight past a scroll still get its date.
      new IntersectionObserver((ents, obs) => { for (const en of ents) if (!en.isIntersecting && en.boundingClientRect.bottom < 0 && !st.revealed[i]) { reveal(true); obs.disconnect(); } }).observe($('.reveal-wrap', block));
    }

    // Each block counts down to its own event's start time.
    function tickCountdown() {
      $$('.reveal-block').forEach(block => {
        const el = $('.countdown', block), ev = config.events[+block.dataset.i];
        const diff = Math.max(0, Math.floor((new Date(ev.start) - Date.now()) / 1000));
        const v = [Math.floor(diff / 86400), Math.floor(diff / 3600) % 24, Math.floor(diff / 60) % 60, diff % 60];
        $$('b', el).forEach((b, k) => { const t = String(v[k]).padStart(2, '0'); if (b.textContent !== t) b.textContent = t; });
        el.setAttribute('aria-label', diff ? v.map((n, k) => `${n} ${labels[st.locale].units[k]}`).join(', ') : labels[st.locale].begun);
      });
    }

    /* Festivities carousel (coverflow) */
    function bindCarousel() {
      const car = $('#carousel'); if (!car) return;
      const cards = $$('.ev-card', car), dots = $$('#dots button'), n = cards.length;
      st.car = clamp(st.car, 0, n - 1);
      const fit = () => { if (!car.isConnected) { removeEventListener('resize', fit); return; } car.style.height = Math.max(...cards.map(c => c.offsetHeight)) + 24 + 'px'; };
      function layout(shift = 0) {
        const rtl = st.locale === 'ur' ? -1 : 1;
        cards.forEach((c, i) => {
          const o = i - st.car + shift, a = Math.abs(o);
          c.style.transform = `translateX(calc(-50% + ${f1(o * 80 * rtl)}%)) translateZ(${f1(-a * 90)}px) rotateY(${f1(-o * 24 * rtl)}deg)`;
          c.style.opacity = a > 1.7 ? 0 : f1(1 - Math.min(a, 1) * .38); c.style.zIndex = 20 - Math.round(a * 4);
          c.style.filter = a > .05 ? `blur(${f1(Math.min(a, 1) * 1.4)}px) saturate(${f1(1 - Math.min(a, 1) * .25)})` : 'none';
          const active = i === st.car; c.classList.toggle('active', active); c.setAttribute('aria-hidden', String(!active));
          $$('a', c).forEach(x => { x.tabIndex = active ? 0 : -1; });
        });
        dots.forEach((d, i) => d.setAttribute('aria-current', String(i === st.car)));
      }
      const go = k => { st.car = clamp(k, 0, n - 1); layout(); };
      layout(); fit(); requestAnimationFrame(fit); addEventListener('resize', fit);
      dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
      $$('.car-nav', car).forEach(b => b.addEventListener('click', () => go(st.car + (b.classList.contains('next') ? 1 : -1) * (st.locale === 'ur' ? -1 : 1))));
      car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(st.car + (st.locale === 'ur' ? -1 : 1)); if (e.key === 'ArrowLeft') go(st.car - (st.locale === 'ur' ? -1 : 1)); });
      let p = null, block = false;
      car.addEventListener('pointerdown', e => { if (n < 2 || e.target.closest('.car-nav')) return; p = { x: e.clientX, y: e.clientY, id: e.pointerId, mode: null }; });
      car.addEventListener('pointermove', e => {
        if (!p || e.pointerId !== p.id) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
        if (!p.mode) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { p.mode = 'x'; car.setPointerCapture(e.pointerId); car.classList.add('dragging'); } else if (Math.abs(dy) > 10) { p = null; return; } }
        if (p.mode === 'x') { const w = cards[0].offsetWidth * .8 || 1; layout(clamp(dx / w * (st.locale === 'ur' ? -1 : 1), -1.2, 1.2)); }
      });
      const end = e => {
        if (!p || e.pointerId !== p.id) return; const dx = e.clientX - p.x, mode = p.mode; p = null; car.classList.remove('dragging');
        if (mode === 'x') { block = true; setTimeout(() => { block = false; }, 60); const dir = st.locale === 'ur' ? -1 : 1; if (dx < -45) go(st.car + dir); else if (dx > 45) go(st.car - dir); else layout(); }
      };
      car.addEventListener('pointerup', end); car.addEventListener('pointercancel', end);
      car.addEventListener('click', e => { if (block) { e.preventDefault(); e.stopPropagation(); return; } const c = e.target.closest('.ev-card'); if (c && !c.classList.contains('active')) { e.preventDefault(); go(+c.dataset.k); } }, true);
    }

    /* Our Story photo stack (only when photos are configured) */
    function bindStory() {
      const stack = $('#stack'); if (!stack) return;
      const photos = $$('.photo', stack), dots = $$('#storyDots button'), n = photos.length;
      function layout(dx = 0) {
        photos.forEach((ph, i) => {
          const depth = (i - st.story + n) % n, top = depth === 0;
          ph.style.zIndex = n - depth; ph.style.opacity = depth > 2 ? 0 : 1;
          ph.style.transform = top ? `translateX(${dx}px) rotate(${f1(dx / 18)}deg)` : `translateY(${depth * 12}px) scale(${f1(1 - depth * .06)}) rotate(${depth % 2 ? 4 : -4}deg)`;
        });
        dots.forEach((d, i) => d.setAttribute('aria-current', String(i === st.story)));
      }
      const go = k => { st.story = (k + n) % n; layout(); };
      layout(); dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
      stack.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(st.story + 1); if (e.key === 'ArrowLeft') go(st.story - 1); });
      let p = null;
      stack.addEventListener('pointerdown', e => { p = { x: e.clientX, y: e.clientY, id: e.pointerId, mode: null }; });
      stack.addEventListener('pointermove', e => {
        if (!p || e.pointerId !== p.id) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
        if (!p.mode) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { p.mode = 'x'; stack.setPointerCapture(e.pointerId); stack.classList.add('dragging'); } else if (Math.abs(dy) > 10) { p = null; return; } }
        if (p.mode === 'x') layout(dx);
      });
      const end = e => { if (!p || e.pointerId !== p.id) return; const dx = e.clientX - p.x, mode = p.mode; p = null; stack.classList.remove('dragging'); if (mode === 'x' && Math.abs(dx) > 70) go(st.story + 1); else layout(); };
      stack.addEventListener('pointerup', end); stack.addEventListener('pointercancel', end);
    }

    async function copyAddress(i) {
      const e = config[st.locale].events[i], text = `${e.venue}, ${oneLine(e.address)}`, l = labels[st.locale];
      try { await navigator.clipboard.writeText(text); toast(l.copied); }
      catch { const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { } ta.remove(); toast(ok ? l.copied : l.copyFail + text); }
    }

    /* How to reach */
    function bindReach() {
      if (!$('#reach')) return;
      const route = $('#route'), tabs = $$('.venue-tabs [role=tab]');
      function show(i, replay) {
        st.venue = i; const d = config[st.locale], e = d.events[i], ev = config.events[i];
        tabs.forEach(t => t.setAttribute('aria-selected', String(+t.dataset.v === i)));
        $('#venueName').textContent = e.venue; $('#venueAddr').textContent = oneLine(e.address);
        $('#routeLabel').textContent = e.name; $('#directions').href = mapHref(ev);
        $('#directions').setAttribute('aria-label', labels[st.locale].mapOf(e.venue));
        if (replay && route.classList.contains('draw')) { route.classList.remove('draw'); void route.offsetWidth; route.classList.add('draw'); }
      }
      show(st.venue, false);
      tabs.forEach(t => t.addEventListener('click', () => show(+t.dataset.v, true)));
      $('#copyAddr').addEventListener('click', () => copyAddress(st.venue));
    }

    /* Add to calendar: a sheet with one Google Calendar link per event, plus an .ics file for Apple / Outlook */
    function openCalendar(only) {
      const sheet = $('#calSheet'), l = labels[st.locale], d = config[st.locale], online = /^https?:$/.test(location.protocol), one = Number.isInteger(only);
      sheet.dir = st.locale === 'ur' ? 'rtl' : 'ltr'; sheet.lang = st.locale;
      const rows = config.events.map((ev, i) => ev.start && (!one || i === only) ? `<a class="cal-row" href="${esc(googleCalUrl(config, i))}" target="_blank" rel="noopener noreferrer">
          <span class="cal-emoji" aria-hidden="true">${esc(ev.emoji || '✨')}</span><span class="cal-text"><b>${esc(d.events[i].name)}</b><small>${esc(d.events[i].weekday)} · ${esc(d.events[i].date)}</small></span><span class="cal-go">${esc(l.calGoogle)} ${icons.right}</span></a>` : '').join('');
      // Online, the .ics is a real file (calendar.ics, written by `npm run pack`) so phones hand it to their calendar app; offline it is generated on the spot.
      const file = one ? `calendar-${config.events[only].id}.ics` : 'calendar.ics', label = one ? l.calOne : l.calAll;
      const all = online ? `<a class="btn-ghost wide" href="${esc(file)}">${icons.calendar}<span>${esc(label)}</span></a>` : `<button class="btn-ghost wide" type="button" id="calIcs">${icons.calendar}<span>${esc(label)}</span></button>`;
      sheet.innerHTML = `<h2 tabindex="-1" autofocus>${esc(l.calTitle)}</h2><p class="sheet-sub">${esc(one ? l.calSubOne : l.calSub)}</p><div class="cal-list">${rows}</div>${all}<button class="sheet-close" type="button">${esc(l.close)}</button>`;
      $('.sheet-close', sheet).addEventListener('click', () => sheet.close());
      const ics = $('#calIcs', sheet);
      if (ics) ics.addEventListener('click', () => {
        const url = URL.createObjectURL(new Blob([icsFile(config, one ? [only] : null)], { type: 'text/calendar;charset=utf-8' })), a = document.createElement('a');
        a.href = url; a.download = one ? `${config.en.groom}-${config.en.bride}-${config.en.events[only].name}.ics` : `${config.en.groom}-${config.en.bride}-Wedding.ics`; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000); toast(l.calDone);
      });
      sheet.showModal();
    }
    $('#calSheet').addEventListener('click', e => { if (e.target.id === 'calSheet') e.target.close(); }); // tap outside closes

    /* Wishes form: WhatsApp or email if configured, otherwise a local review the guest can save. Nothing is sent silently. */
    let reply = '';
    function bindForm() {
      const f = $('#formInner'); if (!f) return;
      f.addEventListener('submit', e => {
        e.preventDefault(); if (!f.reportValidity()) return; const v = new FormData(f), d0 = config.en, l = labels[st.locale];
        reply = `Wedding reply for ${d0.groom} & ${d0.bride}\n\nName: ${v.get('name')}\nEmail: ${v.get('email')}\nAttending: ${v.get('attending')}\n\n${v.get('message')}`;
        if (config.rsvpWhatsApp) { window.open('https://wa.me/' + config.rsvpWhatsApp.replace(/\D/g, '') + '?text=' + encodeURIComponent(reply), '_blank', 'noopener'); toast(l.waOpen); }
        else if (config.rsvpEmail) { location.href = 'mailto:' + encodeURIComponent(config.rsvpEmail) + '?subject=' + encodeURIComponent('Wedding reply — ' + v.get('name')) + '&body=' + encodeURIComponent(reply); toast(l.mailOpen); }
        else { $('#replyText').textContent = reply; $('#review').showModal(); }
      });
    }
    $('#closeReview').addEventListener('click', () => $('#review').close());
    $('#downloadReply').addEventListener('click', () => { const url = URL.createObjectURL(new Blob([reply], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a'); a.href = url; a.download = 'Wedding-Reply.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); });

    /* Scroll-triggered entrances */
    function observe() {
      if (observer) observer.disconnect();
      const els = $$('[data-reveal]', card), route = $('#route');
      if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('shown')); if (route) route.classList.add('draw'); return; }
      observer = new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting) { en.target.classList.add('shown'); observer.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
      els.forEach(e => observer.observe(e));
      if (route) { const ro = new IntersectionObserver(ents => ents.forEach(en => { if (en.isIntersecting) { route.classList.add('draw'); ro.disconnect(); } }), { threshold: .45 }); ro.observe(route); }
    }

    /* Music and language */
    // Music is on by default. Browsers only allow sound after the visitor's first tap, so the card tries to play on load
    // and otherwise starts on the first tap or key press anywhere. Turning it off with the button is remembered for the visit.
    let musicOn = hasAudio;
    async function play() { if (!hasAudio || !musicOn) return; try { await audio.play(); } catch { } updateMusic(); }
    function updateMusic() { const m = $('#music'); if (!hasAudio) { m.hidden = true; return; } m.hidden = false; m.classList.toggle('off', !musicOn); m.setAttribute('aria-label', musicOn ? labels[st.locale].musicOn : labels[st.locale].musicOff); }
    if (hasAudio) { audio.src = opts.source ? opts.source(config.audio) : config.audio; audio.volume = .65; audio.addEventListener('play', updateMusic); audio.addEventListener('pause', updateMusic); }
    $('#music').addEventListener('click', () => {
      if (musicOn && !audio.paused) { musicOn = false; audio.pause(); }
      else { musicOn = true; play(); }
      updateMusic();
    });
    const unlock = e => {
      if (!musicOn || !audio.paused || e.target.closest('#music')) return;
      audio.play().then(() => ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => document.removeEventListener(t, unlock, true))).catch(() => { });
    };
    if (hasAudio) { ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, unlock, true)); play(); }
    let resume = false;
    document.addEventListener('visibilitychange', () => { if (!hasAudio) return; if (document.hidden) { resume = !audio.paused; audio.pause(); } else if (resume && musicOn) audio.play().catch(() => {}); });
    $('#language').addEventListener('click', () => {
      const y = scrollY; st.locale = st.locale === 'en' ? 'ur' : 'en'; html.lang = st.locale;
      if (!st.opened) renderCover();
      renderCard(); $$('[data-reveal]', card).forEach(e => e.classList.add('shown'));
      const route = $('#route'); if (route && st.opened) route.classList.add('draw');
      scrollTo(0, y);
    });

    /* Start */
    const d0 = config.en; document.title = `${fullName(d0, 'groom')} & ${fullName(d0, 'bride')} · ${single >= 0 ? labels.en.invitation(d0.events[single].name) : 'Wedding Invitation'}`;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    html.classList.add('locked'); renderCover(); renderCard();
    startPetals($('#petals'), reduced);
    setInterval(tickCountdown, 1000);
    return { state: st, open: openBook, setLocale: v => { if (v !== st.locale) $('#language').click(); } };
  }

  const api = { mount, labels, icsFile, googleCalUrl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.WeddingRenderer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
