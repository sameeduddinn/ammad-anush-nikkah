/* Edit this file to personalize the invitation. Details below come from the hosts' message. */
(function (root) {
  const config = {
    // Events that get their own "Pull to Reveal" scroll, countdown and Add to calendar button (by id, in order).
    // Each countdown runs to that event's `start`. "After Asar" has no fixed clock time, so the Nikkah uses 4:00 PM.
    revealEvents: ['nikkah', 'baraat', 'valima'],
    // Extra invitation links that show only one event (cover, names, that event's Pull to Reveal, countdown,
    // Add to calendar, a Location button and the closing). `npm run pack` writes <id>.html and Wedding_Card_<Name>.html for each.
    // `node tools/standalone.cjs` exports each one as its own site into ../ammad-anush-<id>.
    invite: 'nikkah', // This site is the Nikkah invitation only.
    singleInvites: [],
    timeZone: 'Asia/Karachi',
    audio: 'assets/music.mp3', // "Sajan Sajan x Batman", 1:02–2:05, chosen by the client (see ASSET_NOTES.md). '' = no music.
    bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', // Set to '' to remove it from the cover.
    initials: ['A', 'A'], // Monogram letters (groom, bride).
    rsvpEmail: '',      // Optional: opens a filled email draft. Nothing is sent automatically.
    rsvpWhatsApp: '',   // Optional: digits only with country code, e.g. 923001234567. Opens WhatsApp with the reply typed in.
    // Optional photos for an "Our Story" stack, e.g. [{ src: 'assets/story-1.jpg', caption: { en: 'Where it began', ur: '...' } }].
    // The section is hidden while this list is empty.
    story: [],
    // One entry per event, in the same order as en.events / ur.events below.
    // mapsUrl (optional) is opened as-is; otherwise mapsQuery is searched on Google Maps.
    // start/end feed "Add to calendar". art: 'nikkah' | 'baraat' | 'valima' picks the card illustration.
    // Add featured: true to an event to show it on a separate crimson reception card instead of in the "Wedding Festivities" carousel.
    events: [
      { id: 'nikkah', emoji: '💍', art: 'nikkah', start: '2026-12-18T16:00:00+05:00', end: '2026-12-18T18:00:00+05:00',
        mapsQuery: 'Quba Masjid Rd, Sector 10 North Karachi, Karachi',
        mapsUrl: 'https://www.google.com/maps/place/Quba+Masjid+Rd,+Sector+10+North+Karachi,+Karachi,+Pakistan/@24.9715662,67.0522334,17z/data=!3m1!4b1!4m6!3m5!1s0x3eb340f15a3113c3:0x25b75acbbc6571df!8m2!3d24.9715614!4d67.0548083!16s%2Fg%2F11sx_zzqt2' },
      { id: 'baraat', emoji: '🐎', art: 'baraat', start: '2027-01-07T20:30:00+05:00', end: '2027-01-07T23:30:00+05:00',
        mapsQuery: 'Sensational Banquet, C-10 Block S, North Nazimabad, Karachi' },
      { id: 'valima', emoji: '🌸', art: 'valima', start: '2027-01-09T13:00:00+05:00', end: '2027-01-09T16:00:00+05:00',
        mapsQuery: 'Reflection Banquet, Maymar, Karachi' }
    ],
    en: {
      // groom/bride: short names (calendar, replies); groomFull/brideFull: shown on the cover, names page and closing.
      groom: 'Ammad', groomFull: 'Muhammad Ammad Waseem', groomRelation: 'Son of', groomParents: 'Muhammad Waseem',
      bride: 'Anush', brideFull: 'Anush Rashid', brideRelation: 'Daughter of', brideParents: 'Muhammad Rashid Khan (Late)',
      coverSubtitle: 'A Wedding Invitation',
      together: 'Together with their families',
      request: 'request the pleasure of your company\nat their wedding',
      blessing: 'With the blessings of Almighty Allah, we joyfully invite you to celebrate the Nikkah, Baraat and Valima of Ammad & Anush with us.\n\nYour presence and prayers will make our joy complete.',
      // Closing blessing on single-event invitations; {event} becomes that event's name.
      blessingOne: 'With the blessings of Almighty Allah, we joyfully invite you to celebrate the {event} of Ammad & Anush with us.\n\nYour presence and prayers will make our joy complete.',
      events: [
        { name: 'Nikkah', weekday: 'Friday', date: '18 December 2026',
          rows: [['Time', 'After Asar prayer']],
          venue: 'Quba Masjid', address: 'Quba Masjid Road, Sector 10,\nNorth Karachi, Karachi' },
        { name: 'Baraat', weekday: 'Thursday', date: '7 January 2027',
          rows: [['Baraat Arrival', '8:30 PM'], ['Dinner', '9:30 PM']],
          venue: 'Sensational Banquet', address: 'C-10, Block S, North Nazimabad,\nKarachi' },
        { name: 'Valima', weekday: 'Saturday', date: '9 January 2027',
          rows: [['Reception', '1:00 PM'], ['Lunch', '2:00 PM']],
          venue: 'Reflection Banquet', address: 'Maymar, Karachi' }
      ],
      closingFrom: ['Muhammad Waseem Ahmad', 'Shahana Begum'], // Names signed under "With love" (one per line).
      closing: 'Insha’Allah, we look forward to celebrating with you.'
    },
    ur: {
      groom: 'عماد', groomFull: 'محمد عماد وسیم', groomRelation: 'فرزندِ', groomParents: 'محمد وسیم',
      bride: 'انوش', brideFull: 'انوش راشد', brideRelation: 'دخترِ', brideParents: 'محمد راشد خان (مرحوم)',
      coverSubtitle: 'دعوتِ شادی',
      together: 'اہلِ خانہ کے ہمراہ',
      request: 'آپ کو تقریبِ عروسی میں\nشرکت کی دعوت دیتے ہیں',
      blessing: 'اللہ تعالیٰ کے فضل و کرم سے ہم آپ کو عماد اور انوش کے نکاح، بارات اور ولیمہ کی تقریبات میں ہمارے ساتھ شرکت کی دعوت دیتے ہیں۔\n\nآپ کی شرکت اور دعائیں ہماری خوشیوں کو مکمل کر دیں گی۔',
      blessingOne: 'اللہ تعالیٰ کے فضل و کرم سے ہم آپ کو عماد اور انوش کی تقریبِ {event} میں ہمارے ساتھ شرکت کی دعوت دیتے ہیں۔\n\nآپ کی شرکت اور دعائیں ہماری خوشیوں کو مکمل کر دیں گی۔',
      events: [
        { name: 'نکاح', weekday: 'جمعہ', date: '۱۸ دسمبر ۲۰۲۶',
          rows: [['وقت', 'بعد نمازِ عصر']],
          venue: 'قبا مسجد', address: 'قبا مسجد روڈ، سیکٹر ۱۰،\nنارتھ کراچی، کراچی' },
        { name: 'بارات', weekday: 'جمعرات', date: '۷ جنوری ۲۰۲۷',
          rows: [['بارات کی آمد', 'رات ۸:۳۰ بجے'], ['کھانا', 'رات ۹:۳۰ بجے']],
          venue: 'سنسیشنل بینکوئٹ', address: 'سی۔۱۰، بلاک ایس، ناظم آباد شمالی،\nکراچی' },
        { name: 'ولیمہ', weekday: 'ہفتہ', date: '۹ جنوری ۲۰۲۷',
          rows: [['استقبال', 'دوپہر ۱:۰۰ بجے'], ['کھانا', 'دوپہر ۲:۰۰ بجے']],
          venue: 'ریفلیکشن بینکوئٹ', address: 'معمار، کراچی' }
      ],
      closingFrom: ['محمد وسیم احمد', 'شاہانہ بیگم'],
      closing: 'ان شاء اللہ، ہم آپ کے منتظر ہیں۔'
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = config;
  else root.WeddingConfig = config;
})(typeof globalThis !== 'undefined' ? globalThis : this);
