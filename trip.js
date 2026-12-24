// Sample trip shared by the four mockups. Content only: each page has its own look.
(function () {
  'use strict';

  const T = window.TRIP = {
    brand: { name: 'Experience Morocco', logo: 'images/logo.png' },
    title: '10 nights in Morocco',
    subtitle: 'Imperial cities, the Sahara and the High Atlas',
    client: 'Mr & Mrs Roehrig',
    agency: 'Coastline Travel Advisors',
    start: '2027-09-25',
    nights: 10,
    travellers: 2,
    version: 'Version 4',
    cover: 'merzouga5',

    advisor: { name: 'Soraya', photo: 'advisor', role: 'Your travel designer', company: 'Experience Morocco', phone: '+212 600 000 000', email: 'soraya@experiencemorocco.com' },

    welcome: [
      'We built this route around the imperial cities and the desert, at an easy pace: two nights in Fes for the medina and its food, a night under the stars near Merzouga, and five slower days in Marrakech to finish.',
      'Tell us what you would like to change and we will send a new version.'
    ],

    highlights: [
      'Street food tasting in the Fes medina',
      'A night in a luxury camp in the Sahara',
      'Sunrise over the dunes and sandboarding',
      'Kasbah Ait Benhaddou',
      'A morning hike in the High Atlas',
      'Royal hammam at La Maison Arabe'
    ],

    // dx, dy and anchor place the label on the map.
    stops: [
      { id: 'casablanca', name: 'Casablanca', nights: 1, lat: 33.57, lon: -7.59, photo: 'casa2', photos: ['casa2', 'casa3', 'casa7'], dx: -19, dy: 5, anchor: 'end', blurb: 'Morocco’s Atlantic gateway, and the Hassan II Mosque standing over the ocean.' },
      { id: 'fes', name: 'Fes', nights: 2, lat: 34.03, lon: -5.0, photo: 'fes1', photos: ['fes1', 'fes2', 'fes8'], dx: 19, dy: 5, anchor: 'start', blurb: 'The oldest imperial city, with a medieval medina of tanneries, medersas and food stalls.' },
      { id: 'sahara', name: 'Sahara · Merzouga', nights: 1, lat: 31.1, lon: -4.01, photo: 'merzouga4', photos: ['merzouga4', 'merzouga6', 'camel1'], dx: 0, dy: 33, anchor: 'middle', blurb: 'The dunes of Erg Chebbi: a camp under the stars, and sunrise from the top of a dune.' },
      { id: 'dades', name: 'Dades', nights: 1, lat: 31.37, lon: -5.98, photo: 'dades1', photos: ['dades1', 'dades5'], dx: 0, dy: -21, anchor: 'middle', blurb: 'Red cliffs, palm groves and kasbahs along the road of a thousand kasbahs.' },
      { id: 'marrakech', name: 'Marrakech', nights: 5, lat: 31.63, lon: -8.0, photo: 'mkech2', photos: ['mkech2', 'mkech5', 'mkech8'], dx: -19, dy: 5, anchor: 'end', blurb: 'Palaces, gardens and souks, with the Atlas mountains an hour away.' }
    ],
    // Places passed or visited on a day trip, shown smaller on the map.
    waypoints: [
      { name: 'Ait Benhaddou', lat: 31.05, lon: -7.13, dx: 8, dy: 18, anchor: 'start' },
      { name: 'Imlil', lat: 31.14, lon: -7.92, dx: -10, dy: 5, anchor: 'end' }
    ],

    days: [
      { stop: 'casablanca', title: 'Casablanca', drive: '~ 0.5 hour', photo: 'casa3', stay: 'lesquare', lines: [
        { t: '15:30', part: 'Afternoon', kind: 'car', text: 'Arrival and pick-up from Casablanca airport' },
        { t: '16:30', part: 'Afternoon', kind: 'bed', text: 'Check-in at Le Square' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'fes', title: 'Casablanca → Fes', drive: '~ 4 hours', photo: 'casa2', stay: 'riadfes', lines: [
        { t: '09:00', part: 'Morning', kind: 'visit', text: 'Guided tour of Hassan II Mosque', exp: 'hassan' },
        { t: '12:30', part: 'Afternoon', kind: 'fork', text: 'Lunch at leisure', x: true },
        { t: '17:30', part: 'Afternoon', kind: 'bed', text: 'Arrival in Fes and check-in at Riad Fès' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'fes', title: 'Fes', drive: '', photo: 'fes2', stay: 'riadfes', lines: [
        { t: '09:30', part: 'Morning', kind: 'visit', text: 'Guided tour of the monuments: Royal Palace, Medersa and Qarawiyyin', exp: 'fesmedina' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch in the medina', x: true },
        { t: '14:30', part: 'Afternoon', kind: 'visit', text: 'Souk, tanneries and artisans’ quarter with your guide', intensity: 'Medium' },
        { t: '19:00', part: 'Evening', kind: 'fork', text: 'Street food tasting tour in the Fes medina', exp: 'fesfood', signature: true, note: 'Come hungry and keep lunch light. This is the evening our guests talk about most.' }
      ] },
      { stop: 'sahara', title: 'Fes → Sahara', drive: '~ 8 hours', photo: 'merzouga6', stay: 'camp', lines: [
        { t: '08:00', part: 'Morning', kind: 'car', text: 'Scenic drive to Merzouga through the cedar forest and the Ziz Valley' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch en route' },
        { t: '17:00', part: 'Afternoon', kind: 'car', text: 'SUV transfer to the camp and check-in' },
        { t: '20:00', part: 'Evening', kind: 'star', text: 'Dinner, campfire and stargazing with local music', exp: 'campfire' }
      ] },
      { stop: 'dades', title: 'Sahara → Dades', drive: '~ 5 hours', photo: 'dades5', stay: 'eden', lines: [
        { t: '06:15', part: 'Morning', kind: 'star', text: 'Sunrise over the dunes and sandboarding', exp: 'sunrise', signature: true, intensity: 'High', note: 'It is an early start, but you can sleep in the car afterwards. Coffee will be waiting at the camp.' },
        { t: '09:30', part: 'Morning', kind: 'car', text: 'Drive to Dades through the Todgha Valley and the gorges' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch en route' },
        { t: '16:30', part: 'Afternoon', kind: 'bed', text: 'Arrival and check-in at Eden Boutique Hotel' },
        { t: '19:30', part: 'Evening', kind: 'fork', text: 'Dinner at your hotel' }
      ] },
      { stop: 'marrakech', title: 'Dades → Marrakech', drive: '~ 6 hours', photo: 'aitb3', stay: 'rhizlane', lines: [
        { t: '09:00', part: 'Morning', kind: 'visit', text: 'Drive to Marrakech with a stop at Kasbah Ait Benhaddou', exp: 'aitb' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch en route' },
        { t: '14:30', part: 'Afternoon', kind: 'car', text: 'Over the Tizi n’Tichka pass to Marrakech' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'marrakech', title: 'Marrakech', drive: '', photo: 'mkech5', stay: 'rhizlane', lines: [
        { t: '09:30', part: 'Morning', kind: 'visit', text: 'Guided tour: Koutoubia, Bahia Palace, spice market and Jewish quarter', exp: 'mkechtour' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch at Le Jardin', x: true },
        { t: '15:00', part: 'Afternoon', kind: 'visit', text: 'Medina, souk, Medersa Ben Youssef and Dar El Bacha' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'marrakech', title: 'Marrakech', drive: '', photo: 'mkech1', stay: 'rhizlane', lines: [
        { t: '10:00', part: 'Morning', kind: 'visit', text: 'Majorelle Garden, Berber Museum and YSL Museum' },
        { t: '', part: 'Afternoon', kind: 'fork', text: 'Lunch at leisure', x: true },
        { t: '17:30', part: 'Afternoon', kind: 'fork', text: 'Marrakech street food tasting tour', exp: 'mkechfood' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'marrakech', title: 'Marrakech · Imlil', drive: '~ 1.5 hours each way', photo: 'imlil1', stay: 'rhizlane', lines: [
        { t: '08:30', part: 'Morning', kind: 'star', text: 'Morning hike in Imlil and tea with a local family', exp: 'imlil', intensity: 'Medium' },
        { t: '13:00', part: 'Afternoon', kind: 'fork', text: 'Lunch in a Berber restaurant' },
        { t: '14:30', part: 'Afternoon', kind: 'car', text: 'Berber villages and drive back to Marrakech' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'marrakech', title: 'Marrakech', drive: '', photo: 'mkech6', stay: 'rhizlane', lines: [
        { t: '', part: 'Morning', kind: 'free', text: 'Morning at leisure to shop' },
        { t: '', part: 'Afternoon', kind: 'fork', text: 'Lunch at leisure', x: true },
        { t: '16:00', part: 'Afternoon', kind: 'star', text: 'Royal hammam at La Maison Arabe', exp: 'hammam', intensity: 'Low' },
        { t: '', part: 'Evening', kind: 'fork', text: 'Dinner at leisure', x: true }
      ] },
      { stop: 'marrakech', title: 'Departure', drive: '~ 0.5 hour', photo: 'mkech3', stay: null, lines: [
        { t: '07:30', part: 'Morning', kind: 'car', text: 'Check-out and drive to the airport for your flight' }
      ] }
    ],

    // rooms: one entry per accommodation pre-booking, with the values as Salesforce stores them (the service's name, Bedding, Board Type, Quantity).
    hotels: {
      lesquare: { name: 'Le Square by Onomo Collection', place: 'Casablanca', nights: 1, rooms: [{ qty: 1, room: 'Chambre Supérieure', bed: 'King', board: 'Bed & Breakfast' }], stars: 5, photos: ['hsquare4', 'hsquare3', 'hsquare2', 'hsquare1'],
        text: 'A modern urban escape with sleek interiors, warm Moroccan touches and bright, comfortable rooms, close to Casablanca’s shopping and cultural highlights.' },
      riadfes: { note: 'My favourite riad in Fes. Ask for mint tea on the rooftop at sunset.', name: 'Riad Fès', place: 'Fes', nights: 2, rooms: [{ qty: 1, room: 'Deluxe Superior', bed: 'King', board: 'Bed & Breakfast' }], stars: 5, photos: ['hfes6', 'hfes2', 'hfes5', 'hfes1', 'hfes3'],
        text: 'A majestic reflection of the city’s imperial past. Part of the Relais & Châteaux collection, the riad blends Andalusian, Baroque and Moorish architecture across its courtyards and salons.' },
      camp: { name: 'Desert Luxury Camp Merzouga', place: 'Sahara', nights: 1, rooms: [{ qty: 1, room: 'Tent at the Main Camp', bed: 'King', board: 'Half Board' }], stars: 5, photos: ['hcamp1', 'hcamp2', 'hcamp3', 'hcamp4', 'hcamp6'],
        text: 'Your scenic drive to the Sahara ends at the camp. Enjoy a glass of mint tea as a local band sets the tone for a night of music, warmth and starlit skies.' },
      eden: { name: 'Eden Boutique Hotel', place: 'Dades', nights: 1, rooms: [{ qty: 1, room: 'Suite prestige (King Suite With Mountain View)', bed: 'King', board: 'Half Board' }], stars: 5, photos: ['heden3', 'heden2', 'heden1', 'heden5'],
        text: 'A hidden gem set between towering cliffs and the soft flow of the Dades River, a peaceful and intimate stop on the road to Marrakech.' },
      rhizlane: { name: 'Dar Rhizlane', place: 'Marrakech', nights: 5, rooms: [{ qty: 1, room: 'Suite La Favorite', bed: 'King', board: 'Bed & Breakfast' }], stars: 5, photos: ['hrhiz3', 'hrhiz4', 'hrhiz1', 'hrhiz2', 'hrhiz5'],
        text: 'A palatial residence in the elegant Hivernage district, surrounded by a century-old garden, with an outdoor pool and a refined Moroccan and Italian restaurant.' }
    },
    hotelOrder: ['lesquare', 'riadfes', 'camp', 'eden', 'rhizlane'],

    experiences: {
      hassan: { title: 'Hassan II Mosque', place: 'Casablanca', day: 2, duration: '1.5 hours', format: 'Private guide', photos: ['casa2', 'casa4'],
        text: 'One of the few mosques in Morocco open to visitors. Your guide takes you through the prayer hall, built partly over the Atlantic, and its carved cedar, marble and zellige.' },
      fesmedina: { title: 'The Fes medina with your guide', place: 'Fes', day: 3, duration: 'Full day', format: 'Private guide', photos: ['fes2', 'fes8', 'fes6'],
        text: 'A day on foot in the largest car-free city in the world: the Royal Palace gates, the Qarawiyyin, a medersa, the tanneries seen from a terrace and the artisans at work.' },
      fesfood: { title: 'Street food tasting in the Fes medina', place: 'Fes', day: 3, duration: '3 hours', format: 'Private', photos: ['e_fes_food'],
        text: 'An evening walk from stall to stall with a local food guide: msemen, bissara, olives, grilled meats and mint tea, in the alleys where Fassis eat.' },
      campfire: { title: 'An evening in the Sahara', place: 'Merzouga', day: 4, duration: 'Evening', format: 'At your camp', photos: ['fire3', 'hcamp1'],
        text: 'Dinner at the camp, then music around the fire and a sky with no city lights for a hundred kilometres.' },
      sunrise: { title: 'Sunrise over the dunes and sandboarding', place: 'Merzouga', day: 5, stop: 'sahara', duration: '2 hours', format: 'Private', photos: ['sand1', 'merzouga6', 'camel2'],
        text: 'Climb a dune of Erg Chebbi before dawn, watch the light turn the sand orange, and ride a board back down.' },
      aitb: { title: 'Kasbah Ait Benhaddou', place: 'On the road to Marrakech', day: 6, duration: '1.5 hours', format: 'With your guide', photos: ['aitb3', 'aitb2'],
        text: 'A fortified village of earth and straw on the old caravan route, listed by UNESCO and used as a set for many films.' },
      mkechtour: { title: 'Marrakech palaces and medina', place: 'Marrakech', day: 7, duration: 'Full day', format: 'Private guide', photos: ['mkech5', 'mkech1', 'mkech3'],
        text: 'The Koutoubia, Bahia Palace and the Jewish quarter in the morning; the souks, Medersa Ben Youssef and Dar El Bacha after lunch.' },
      mkechfood: { title: 'Marrakech street food tasting tour', place: 'Marrakech', day: 8, duration: '3.5 hours', format: 'Shared', photos: ['e_mkech_food', 'mkech2', 'mkech8'],
        text: 'Jemaa el-Fna as the stalls light up: slow-roasted lamb, snail broth for the curious, and sweets from a family bakery.' },
      imlil: { title: 'Morning hike in Imlil and tea with a local family', place: 'High Atlas', day: 9, duration: 'Half day', format: 'Private mountain guide', photos: ['imlil5', 'imlil1', 'imlil7'],
        text: 'An easy walk between walnut groves and Berber villages below Mount Toubkal, with mules carrying the day packs and tea in a family home.' },
      hammam: { title: 'Royal hammam at La Maison Arabe', place: 'Marrakech', day: 10, duration: '2 hours', format: 'Private', photos: ['e_hammam', 'arabe1'],
        text: 'Black soap, a traditional scrub and a massage in the spa of a landmark riad of the medina.' }
    },
    experienceOrder: ['hassan', 'fesmedina', 'fesfood', 'campfire', 'sunrise', 'aitb', 'mkechtour', 'mkechfood', 'imlil', 'hammam'],

    gettingAround: {
      heading: 'Your own car and driver',
      text: 'A Toyota Prado SUV or Mercedes minivan with a dedicated private driver stays with you for the whole trip. The vehicle has air conditioning and a wifi hotspot. A national guide joins you for the guided visits in Fes and Marrakech.',
      note: 'Driving times are indicative and depend on weather, traffic and vehicle.'
    },

    price: {
      perPerson: '$7,445', total: '$14,890', basis: 'per person, based on 2 travellers sharing',
      includes: ['10 nights in the hotels listed', 'Private SUV with driver for the whole trip', 'National guide for the guided visits', 'The experiences and meals shown as included', 'Airport transfers'],
      excludes: ['International flights', 'Meals shown as not included']
    },
    bookingSteps: [
      ['30% deposit', 'When you are ready to book, a 30% deposit confirms the trip. It is not refundable.'],
      ['Within 10 days', 'We confirm all accommodations and activities.'],
      ['8 weeks before arrival', 'The balance payment is due.'],
      ['3 weeks before arrival', 'We share the arrival booklet with your ground team’s contacts.'],
      ['2 weeks before arrival', 'An optional call to review the itinerary.']
    ],
    howToPay: 'When you are ready to book, we send you a secure payment link. You can pay by credit card through the link, or by bank transfer (international wire).',
    cancellation: [
      ['More than 60 days before arrival', '70% refund'],
      ['60 to 15 days before arrival', '50% refund'],
      ['Less than 15 days before arrival', 'No refund']
    ],
    about: [
      'Experience Morocco is a leading provider of highly curated, authentic trips across Morocco. Co-founded by two Moroccans who got their MBAs in the US, we offer journeys that go beyond typical tourist circuits.',
      'We support the Jadara Foundation, which gives young Moroccans scholarships and mentorship, and Sporting Club Casablanca, an independent women’s soccer club.'
    ]
  };

  // ---- helpers shared by the four pages ----

  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  T.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  T.img = key => 'images/' + key + '.jpg';
  // Short label for a line that has no clock time.
  T.short = { Morning: 'AM', Afternoon: 'PM', Evening: 'Eve' };
  // The animated cover: the trip's photos fade into one another with a slow zoom, on a loop. No video file.
  T.coverSlides = [
    { photo: 'merzouga5', name: 'The Sahara' },
    { photo: 'casa2', name: 'Casablanca', pos: '50% 18%' },
    { photo: 'fes1', name: 'Fes' },
    { photo: 'dades1', name: 'Dades' },
    { photo: 'aitb3', name: 'Ait Benhaddou' },
    { photo: 'mkech2', name: 'Marrakech', pos: '50% 22%' },
    { photo: 'imlil1', name: 'The High Atlas' }
  ];
  (function () {
    const STEP = 4.6, FADE = 1.4, n = T.coverSlides.length, total = STEP * n;
    const pc = s => (s / total * 100).toFixed(2) + '%';
    const css =
      '.kb{position:absolute;inset:0;overflow:hidden;background:#1b1a18}' +
      '.kb img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;opacity:0;animation:kb-a ' + total + 's linear infinite;will-change:opacity,transform}' +
      '.kb img:nth-of-type(even){animation-name:kb-b}' +
      '@keyframes kb-a{0%{opacity:0;transform:scale(1)}' + pc(FADE) + '{opacity:1}' + pc(STEP) + '{opacity:1}' + pc(STEP + FADE) + '{opacity:0;transform:scale(1.1)}100%{opacity:0;transform:scale(1.1)}}' +
      '@keyframes kb-b{0%{opacity:0;transform:scale(1.12) translateX(-1.2%)}' + pc(FADE) + '{opacity:1}' + pc(STEP) + '{opacity:1}' + pc(STEP + FADE) + '{opacity:0;transform:scale(1.02) translateX(1.2%)}100%{opacity:0;transform:scale(1.02) translateX(1.2%)}}' +
      '.kb-name{position:absolute;z-index:2;top:20px;right:22px;display:inline-flex;align-items:center;gap:6px;color:#fff;font-size:12.5px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;text-shadow:0 1px 10px rgba(0,0,0,.65);opacity:0;animation:kb-n ' + total + 's linear infinite}' +
      '@keyframes kb-n{0%,' + pc(FADE) + '{opacity:0}' + pc(FADE + 0.6) + '{opacity:1}' + pc(STEP - 0.5) + '{opacity:1}' + pc(STEP) + ',100%{opacity:0}}' +
      '@media (max-width:700px){.kb-name{display:none}}' +
      '@media (prefers-reduced-motion:reduce){.kb img,.kb-name{animation:none}.kb img:first-of-type{opacity:1}}';
    document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');
    // Each photo starts one step after the one before; the first is already fully shown when the page opens.
    const delay = i => 'animation-delay:' + (i * STEP - FADE).toFixed(2) + 's';
    T.coverShow = () => '<div class="kb" aria-hidden="true">' +
      T.coverSlides.map((s, i) => '<img src="' + T.img(s.photo) + '" alt="" style="' + delay(i) + (s.pos ? ';object-position:' + s.pos : '') + '">').join('') +
      T.coverSlides.map((s, i) => '<span class="kb-name" style="' + delay(i) + '">' + T.icon('pin', 14) + T.esc(s.name) + '</span>').join('') +
      '</div>';
  })();

  // Date of day `index` (0-based) as parts, computed in UTC so the browser's time zone cannot shift it.
  T.date = function (index) {
    const [y, m, d] = T.start.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + index));
    const wd = WEEKDAYS[dt.getUTCDay()], mo = MONTHS[dt.getUTCMonth()];
    return { d: dt.getUTCDate(), wd, wd3: wd.slice(0, 3), mo, mo3: mo.slice(0, 3), y: dt.getUTCFullYear() };
  };
  T.dateRange = function () {
    const a = T.date(0), b = T.date(T.nights);
    return a.d + ' ' + a.mo + ' – ' + b.d + ' ' + b.mo + ' ' + b.y;
  };
  T.dateRangeShort = function () {
    const a = T.date(0), b = T.date(T.nights);
    return a.d + ' ' + a.mo3 + ' – ' + b.d + ' ' + b.mo3 + ' ' + b.y;
  };
  // The stop an experience is shown under: normally the stop of its day, unless it happens before leaving the previous one.
  T.expStop = x => x.stop || T.days[x.day - 1].stop;
  // First and last day index of each stop, in trip order.
  T.stopDays = function (stopId) {
    const idx = T.days.map((d, i) => d.stop === stopId ? i : -1).filter(i => i >= 0);
    return { first: idx[0], last: idx[idx.length - 1] };
  };

  const ICONS = {
    car: '<path d="M5 17h14M6 17v2M18 17v2M4 13l2-6h12l2 6v4H4z"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>',
    bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',
    fork: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 2-2 7 0 9v9"/>',
    visit: '<path d="M4 21h16M6 21V10M10 21V10M14 21V10M18 21V10M3 10l9-6 9 6z"/>',
    star: '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z"/>',
    free: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3.5"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.6-3.600 3.400-5.500 7-5.500s6.400 1.900 7 5.500"/>',
    users: '<circle cx="9" cy="8.500" r="3"/><path d="M3 19.500c.5-3 2.800-4.700 6-4.700s5.500 1.700 6 4.700"/><circle cx="17" cy="9.500" r="2.400"/><path d="M17.500 14.800c2 .3 3.300 1.700 3.700 3.900"/>',
    pdf: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M9.5 17v-4h1.2a1.2 1.2 0 0 1 0 2.4H9.5M13.5 13v4h.8a2 2 0 0 0 0-4z"/>',
    chat: '<path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z"/><path d="M9 10.5c.5 2 2 3.500 4 4l1.200-1.200 1.800.9"/>',
    moon: '<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800"/>'
  };
  T.icon = (name, size) => '<svg class="ico" width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';

  // Light and dark. The page follows the device setting until the visitor picks one; the choice is kept for all four pages.
  const html = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('mockup-theme'); } catch (err) { /* private mode: follow the device */ }
  html.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.head.insertAdjacentHTML('beforeend', '<style>[data-theme-toggle]{cursor:pointer;color:inherit;font:inherit}[data-theme-toggle] span{display:inline-flex}[data-theme="dark"] .t-moon,[data-theme="light"] .t-sun{display:none}</style>');
  T.themeButton = cls => '<button type="button" class="' + cls + '" data-theme-toggle aria-label="Switch between light and dark" title="Light or dark">' +
    '<span class="t-moon">' + T.icon('moon', 16) + '</span><span class="t-sun">' + T.icon('sun', 16) + '</span></button>';
  document.addEventListener('click', ev => {
    if (!ev.target.closest('[data-theme-toggle]')) return;
    html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('mockup-theme', html.dataset.theme); } catch (err) { /* not kept */ }
  });

  // The travel designer's photo, in whatever round frame a page gives it (its class sets the size).
  document.head.insertAdjacentHTML('beforeend', '<style>.has-photo{overflow:hidden;padding:0!important}.has-photo img{display:block;width:100%;height:100%;max-width:none;object-fit:cover}</style>');
  T.face = cls => '<div class="' + cls + ' has-photo"><img src="' + T.img(T.advisor.photo) + '" alt="' + T.esc(T.advisor.name) + '"></div>';

  // Advisor notes and client comments, the same on all four pages. Each page sets the --tk-* colours in :root and places .talk in its layout.
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.talk{color:var(--tk-text);text-align:left}.talk .ico{color:inherit;margin:0}' +
    '.tk-note,.tk-cm{display:flex;gap:12px;margin-top:12px;padding:12px 14px;border-radius:var(--tk-r);line-height:1.4}' +
    '.tk-note{background:var(--tk-note);border-left:3px solid var(--tk-accent);font-style:italic}' +
    '.tk-cm{background:var(--tk-bg);border:1px solid var(--tk-line)}' +
    '.tk-av{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:600 13px/1 var(--tk-font);background:var(--tk-bg);border:1px solid var(--tk-line);color:var(--tk-accent)}' +
    '.tk-note b,.tk-cm b{display:block;font:600 11px/1.4 var(--tk-font);letter-spacing:.12em;text-transform:uppercase;color:var(--tk-muted);margin-bottom:2px}' +
    '.talk .tk-cm p{margin:0;font-size:inherit;color:inherit;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.tk-rm{margin-left:auto;align-self:start;border:0;background:none;color:var(--tk-muted);font:400 22px/1 var(--tk-font);cursor:pointer;padding:0 2px}' +
    '.tk-ask{margin-top:12px}' +
    '.tk-ask summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font:600 12px/1.2 var(--tk-font);letter-spacing:.08em;text-transform:uppercase;color:var(--tk-accent);border:1px solid var(--tk-accent);padding:8px 14px;border-radius:999px}' +
    '.tk-ask summary::-webkit-details-marker{display:none}' +
    '.tk-ask summary:hover,.tk-ask[open] summary{background:var(--tk-fill);border-color:var(--tk-fill);color:var(--tk-on)}' +
    '.tk-ask textarea{display:block;width:100%;min-height:84px;margin:10px 0;padding:12px 14px;border:1px solid var(--tk-line);border-radius:var(--tk-r);background:var(--tk-bg);color:inherit;font:inherit;resize:vertical}' +
    '.tk-ask textarea:focus{outline:2px solid var(--tk-accent);outline-offset:-1px}' +
    '.tk-post{cursor:pointer;font:600 12px/1.2 var(--tk-font);letter-spacing:.08em;text-transform:uppercase;padding:10px 16px;border-radius:999px;border:1px solid var(--tk-fill);background:var(--tk-fill);color:var(--tk-on)}' +
    '[data-for]{position:relative}[data-for].has-cm::after{content:"";position:absolute;top:3px;right:3px;width:7px;height:7px;border-radius:50%;background:var(--tk-accent)}[data-for].on.has-cm::after{background:currentColor}' +
    '</style>');
  // key names the item (a line or a hotel); the same key on every page, so a comment shows in all four.
  T.talk = (key, note) => '<div class="talk" data-key="' + key + '">' +
    (note ? '<div class="tk-note">' + T.face('tk-av') + '<div><b>A note from ' + T.esc(T.advisor.name) + '</b>' + T.esc(note) + '</div></div>' : '') +
    '<div class="tk-thread"></div>' +
    '<details class="tk-ask"><summary>' + T.icon('chat', 15) + '<span></span></summary>' +
    '<form><textarea required aria-label="Your comment" placeholder="Write your comment here"></textarea><button class="tk-post" type="submit">Post comment</button></form></details></div>';
  // Comments are kept in this browser. Menu links (data-for="section id") get a dot when their section has a comment.
  T.talkInit = function (root) {
    const STORE = 'mockup-comments';
    let all = {};
    try { all = JSON.parse(localStorage.getItem(STORE)) || {}; } catch (err) { /* nothing saved, or storage is off */ }
    const save = () => { try { localStorage.setItem(STORE, JSON.stringify(all)); } catch (err) { /* kept until the page closes */ } };
    const when = at => new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    const initial = T.client.trim().split(' ').pop()[0];
    function paint() {
      root.querySelectorAll('.talk').forEach(t => {
        const list = all[t.dataset.key] || [];
        t.querySelector('.tk-thread').innerHTML = list.map((c, n) => '<div class="tk-cm"><div class="tk-av">' + T.esc(initial) + '</div><div><b>' + T.esc(T.client) + ' · ' + when(c.at) + '</b><p>' + T.esc(c.text) + '</p></div>' +
          '<button type="button" class="tk-rm" data-rm="' + n + '" aria-label="Delete this comment" title="Delete">×</button></div>').join('');
        t.querySelector('summary span').textContent = list.length ? 'Add another comment' : 'Add a comment';
      });
      document.querySelectorAll('[data-for]').forEach(a => { const sec = document.getElementById(a.dataset.for); a.classList.toggle('has-cm', !!(sec && sec.querySelector('.tk-cm'))); });
    }
    root.addEventListener('submit', ev => {
      ev.preventDefault();
      const key = ev.target.closest('.talk').dataset.key, box = ev.target.querySelector('textarea'), text = box.value.trim();
      if (!text) return;
      (all[key] = all[key] || []).push({ text, at: Date.now() });
      save(); box.value = ''; ev.target.closest('details').open = false; paint();
    });
    root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-rm]');
      if (!b) return;
      const key = b.closest('.talk').dataset.key;
      all[key].splice(+b.dataset.rm, 1);
      if (!all[key].length) delete all[key];
      save(); paint();
    });
    root.addEventListener('toggle', ev => { if (ev.target.open) ev.target.querySelector('textarea').focus(); }, true);
    paint();
  };

  // The route map, as the arrival booklet draws it (see map.js). Pins and line take --map-pin and --map-pin-text from each page.
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.tripmap{position:relative;overflow:hidden}' +
    '.lmap{width:100%;aspect-ratio:680/540;isolation:isolate}' +
    '.lmap{--map-water:#d4dadc;--map-land:#fafaf8;--map-coast:#c4cacd;--map-label:#7f858a}' +
    '[data-theme="dark"] .lmap{--map-water:#1a1b1e;--map-land:#2d2e32;--map-coast:#3e4045;--map-label:#9196a0}' +
    '.lmap.leaflet-container{background:var(--map-water);font:12px/1.4 system-ui,"Segoe UI",sans-serif}' +
    '.lland{fill:var(--map-land);fill-opacity:1;stroke:var(--map-coast);stroke-width:1}' +
    '.lcity{position:absolute;transform:translate(-50%,-50%);white-space:nowrap;font:500 11px/1 system-ui,"Segoe UI",sans-serif;letter-spacing:.02em;color:var(--map-label);text-shadow:0 0 3px var(--map-land),0 0 3px var(--map-land)}' +
    '.lmap:not(.zoomed) .lcity.minor{display:none}' +
    '.lpin{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--map-pin,#b91c1c);color:var(--map-pin-text,#fff);font:700 13px/1 system-ui,sans-serif;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4);transition:transform .2s}' +
    '.lpin.on{transform:scale(1.25)}' +
    '.lroute{stroke:var(--map-pin,#b91c1c)}' +
    '.lmap .leaflet-popup-content{margin:10px 14px;font:600 13px/1.3 system-ui,"Segoe UI",sans-serif}' +
    '@media (prefers-reduced-motion:reduce){.lpin{transition:none}}' +
    '</style>');
  T.map = () => TripMap.html(T.stops.map(s => ({ id: s.id, n: s.name, lat: s.lat, lon: s.lon })));
  document.addEventListener('DOMContentLoaded', () => TripMap.init(document));
})();
