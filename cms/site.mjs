// Phukumhom's part of the kit: which texts SPINE lists, where each one shows, and which are locked and why.
//
// Sentences and headings are open. Locked: what must agree with the booking page or was confirmed by the resort for one
// exact wording (times, room sizes, house rules, the dark sky status), names and the address, privacy and terms.
// Not listed: words only a screen reader says, texts of parts the website does not show (group stays, offers, the form
// that sends), and the italic word of a heading (src/content keeps it; it is italic while the heading still has it).
import { contentSite } from './kit/content.mjs';

const C = 'src/content/', P = C + 'pages/', H = P + 'home/';
const LOCK = {
  FACT: 'A fact about the rooms that has to agree with the booking page. The resort confirms a change with O2 first.',
  BOOKING: 'How booking works, or a rule guests rely on. The resort confirms a change with O2 first.',
  SAME: 'The same sentence stands on every room’s page. Ask O2, and they change together.',
  SKY: 'The resort’s dark sky status, in the resort’s own confirmed words. Any change goes through O2.',
  SENDS: 'What this page does with what a visitor types. The privacy page and the website terms say the same, so O2 changes them together.',
  NAME: 'A name.', ADDRESS: 'The address, as the map and the search engines have it. Ask O2, and every place changes together.',
  GOOGLE: 'Google’s own figure with the date it was read. O2 updates it.',
  LEGAL: 'Privacy, cookie, terms and copyright wording is changed by O2, together with what the website really does.',
};
const ROOMS = { 'deluxe-balcony': 'Deluxe Balcony', 'deluxe-bathtub': 'Deluxe Bathtub', 'executive-pool-spa': 'Executive Pool Spa' };
const at = (p) => ({ en: `/en/${p}`, th: `/th/${p}` }), mod = (...n) => n.map((x) => `[class*="${x}-module__"]`).join(', ');
const PAGES = { home: '', stay: 'stay/', ...Object.fromEntries(Object.keys(ROOMS).map((r) => [r, `stay/${r}/`])), dining: 'dining/', experiences: 'experiences/', gallery: 'gallery/', location: 'location/', contact: 'contact/', faq: 'faq/', privacy: 'privacy/', terms: 'terms/', 'not-found': 'page-not-found/' };
const CLOSING = mod('HomeClosing');

/** What a text is, by the last part of its key. A row may say it better. */
const SAY = {
  kicker: 'Small line above the heading', title: 'Heading', heading: 'Heading', intro: 'Introduction beside the heading', heroKicker: 'Small line over the photograph', statement: 'Opening sentence',
  'body.0': 'First paragraph', 'body.1': 'Second paragraph', ask: 'Link under the text', hint: 'Beside the row of photographs', lead: 'Under the line',
};
/** [key, what it is, lock] rows for one part of the website: "key" | "key: what it is" | "key: what it is ! LOCK". `where` is { page, id (on the page), scope }. */
const part = (tab, section, where, { page = 'home', id, scope = id && `#${id}`, ...more }, prefix, rows) => rows.map((row) => {
  const [, name, say, lock] = /^([^:!\s]+)(?::\s*(.*?))?(?:\s*!\s*(\w+))?$/.exec(row) ?? [], label = say || SAY[name];
  if (!label || (lock && !LOCK[lock])) throw new Error(`cms/site.mjs: ${prefix}${row}`);
  // the small line and the heading of a chapter often say the same: each is looked for in its own place (the small line also
  // in the list of chapters at the side), and so is the small line over a page's first photograph
  const narrow = name === 'heroKicker' ? mod('PageHero') : id && scope === `#${id}` && /(^|\.)(kicker|title|title\.rest)$/.test(name) ? (/kicker$/.test(name) ? `#${id} p, ${mod('ChapterIndex')}` : `#${id} h2`) : scope;
  return { key: prefix + name, tab, section, where, label, paths: at(PAGES[page]), ...(narrow ? { scope: narrow } : {}), ...(id ? { link: `#${id}` } : {}), ...more, ...(lock ? { lock: LOCK[lock] } : {}) };
});

const HOME = [
  ...part('Home', 'Top of the page', 'Home page, over the first photograph', { id: 'home-hero' }, 'home.hero.', ['locality: Under the resort’s name ! ADDRESS', 'line.first: Big line, first half', 'line.second: Big line, second half', 'supporting: Under the big line', 'planHint: In the “Plan your stay” button (phone)', 'scroll: At the foot of the photograph']),
  ...part('Home', 'Top of the page', 'Home page, over the first photograph', { id: 'home-hero' }, 'ui.actions.', ['exploreRooms: Button to the rooms', 'planStay: “Plan your stay” button (phone)']),
  ...part('Home', '01 The setting', 'Home page, under the first photograph', { id: 'story' }, 'home.setting.', ['kicker', 'title', 'intro', 'statement.text: Big sentence', 'statementMore: After the big sentence', 'tiles.roomTypes.label: Under the number of room types', 'tiles.roomTypes.note: Small line under it ! FACT', 'tiles.checkIn.label: Before the check-in time', 'tiles.checkOut.label: Before the check-out time', 'tiles.reference: Under the times ! BOOKING', 'note: Last line ! ADDRESS']),
  ...part('Home', 'Photograph with a line', 'Home page, the wide photograph after The setting', { scope: mod('BandRooftopView'), link: '#story' }, 'home.setting.band.', ['kicker: Small line', 'line.text: Big line']),
  ...part('Home', '02 Choose your stay', 'Home page, the three rooms', { id: 'stay' }, 'home.stay.', ['kicker', 'title', 'intro']),
  ...part('Home', '02 Choose your stay', 'Home page, the three rooms', { id: 'stay' }, 'ui.actions.', ['compareRooms: Button that opens the comparison', 'allRooms: Link to all rooms']),
  ...part('Home', '03 The rooftop', 'Home page, the rooftop through the day', { id: 'rooftop' }, 'home.rooftop.', ['kicker', 'title', 'rooftops: First sentence ({room} becomes the room’s name) ! FACT', 'tub: Second sentence ! FACT', 'sharedPool: Third sentence ! FACT', 'viewRoom: Button to the room ({room} becomes its name)', 'compare: Button to the comparison', 'stops.day: The first hour', 'stops.lowSun: The second hour', 'stops.dusk: The third hour', 'hint: On the photograph', 'now: The time now ({time} becomes the time)', 'invite: After the time', 'nowMark: The mark at the time now', 'caption: Under the photograph ({room} becomes the room’s name)']),
  ...part('Home', '03 The rooftop', 'Home page, the rooftop through the day', { id: 'rooftop' }, 'sky.', ['clearEvening: About the evening', 'skyNote: Small print about the times']),
  ...part('Home', '04 Garden and table', 'Home page, the kitchen garden and the pavilion', { id: 'table' }, 'home.table.', ['kicker', 'title', 'intro', 'notes.garden: Above the first note', 'notes.season: Above the second note', 'reelKicker: Above the row of photographs', 'reelHint: Beside the row of photographs', 'reelNote: Under the row of photographs']),
  ...part('Home', '05 Time around the resort', 'Home page, the four tiles', { id: 'grounds' }, 'home.grounds.', ['kicker', 'title', 'intro', 'excerpts.gardens-and-pond: Under “The gardens and the pond”', 'excerpts.private-rooftop: Under “Mornings and evenings on the rooftop”', 'excerpts.shared-pool: Under “The shared pool” ! FACT', 'excerpts.stargazing: Under “Stargazing under a dark sky” ! SKY', 'ask: Under the tiles']),
  ...part('Home', 'Photographs', 'Home page, the row of photographs that moves', { id: 'reel', scope: '#reel, #reel h2' }, 'home.reel.', ['kicker: Heading, set small', 'line: Big line', 'lead', 'hint', 'open: Button to the gallery']),
  ...part('Home', '07 Getting here', 'Home page, the last chapter', { id: 'arrive' }, 'home.arrive.', ['kicker', 'title', 'intro', 'locality: On the photograph ! ADDRESS']),
];

const STAY = [
  ...part('Stay', 'Rooms page: top', 'Rooms page', { page: 'stay', scope: 'main' }, 'stay.', ['heroKicker', 'statement: Opening sentence ! FACT', 'body.0: First paragraph ! FACT', 'body.1: Second paragraph ! BOOKING', 'glance.types: At a glance, line 1 ! FACT', 'glance.rooftops: At a glance, line 2 ! FACT', 'glance.times: At a glance, line 3 (the times are filled in) ! BOOKING', 'glance.chosen: At a glance, line 4 ! BOOKING']),
  ...part('Stay', 'Rooms page: the three rooms', 'Rooms page', { page: 'stay', id: 'rooms' }, 'stay.rooms.', ['kicker', 'title', 'intro']),
  ...part('Stay', 'Rooms page: photograph with a line', 'Rooms page', { page: 'stay', scope: mod('StatementBand'), link: '#compare' }, 'stay.', ['band: Big line ! FACT']),
  ...part('Stay', 'Rooms page: comparison', 'Rooms page', { page: 'stay', id: 'compare' }, 'stay.compare.', ['kicker', 'title', 'intro']),
  ...part('Stay', 'Rooms page: before you book', 'Rooms page', { page: 'stay', id: 'details' }, 'stay.practical.', ['kicker', 'title', 'intro', 'checkIn: Before the check-in time', 'checkOut: Before the check-out time', 'listed: Under the times ! BOOKING', 'notes.0: Line 1 ! BOOKING', 'notes.1: Line 2 ! BOOKING', 'notes.2: Line 3 ! BOOKING', 'notes.3: Line 4 ! BOOKING', 'notes.4: Line 5', 'ask: Link under the lines']),
  ...part('Stay', 'Rooms page: foot', 'Rooms page', { page: 'stay', scope: CLOSING }, 'stay.', ['closingSecondary: Second button at the foot of the page']),
  ...Object.entries(ROOMS).flatMap(([id, name]) => [
    ...part('Stay', name, `${name}: its page, the rooms page and the home page`, { page: id, scope: 'main' }, `rooms.${id}.`, ['gloss: What kind of room it is ! FACT', 'distinction: The one sentence about this room ! FACT']),
    ...part('Stay', name, `${name}: its own page`, { page: id, scope: 'main' }, `rooms.${id}.`, ['summary: Paragraph ! FACT', ...(id === 'deluxe-balcony' ? ['outdoors: Outdoors ! FACT'] : []), 'bathing: Bathing ! FACT']),
    ...part('Stay', name, `${name}: its own page, Good to know`, { page: id, id: 'details' }, `rooms.${id}.goodToKnow.`, id === 'executive-pool-spa' ? ['1: Good to know: the spa tub', '2: Good to know: breakfast ! SAME', '3: Good to know: beds ! SAME', '4: Good to know: steps'] : ['0: Good to know: the pool ! SAME', '1: Good to know: breakfast ! SAME', '2: Good to know: beds ! SAME', '3: Good to know: steps']),
  ]),
  ...part('Stay', 'Every room’s page', 'The page of each room', { page: 'deluxe-balcony', scope: 'main' }, 'room.', ['facts.heading: Above the size and guests', 'facts.sizeUnit: After the size ! FACT', 'facts.sizeLabel: Under the size', 'facts.guestsLabel: Under the number of guests ! FACT', 'facts.guestsNote: Small line under it ! FACT', 'facts.listed: Where the figures come from ({date} becomes the date) ! FACT', 'facts.features: Above what the room has', 'panel.kicker: Booking panel, small line', 'panel.chosen: Booking panel, how the room is chosen ! BOOKING', 'panel.timesHeading: Booking panel, above the times', 'panel.checkIn: Booking panel, check-in', 'panel.checkOut: Booking panel, check-out', 'panel.from: Check-in time ({time} becomes the time)', 'panel.until: Check-out time ({time} becomes the time)', 'panel.listed: Booking panel, under the times ! BOOKING', 'others.kicker: Other rooms, small line', 'others.heading: Other rooms, heading', 'others.lead: Other rooms, under the heading', 'closingSecondary: Second button at the foot of the page']),
  ...part('Stay', 'Every room’s page', 'The page of each room', { page: 'deluxe-balcony', id: 'photos' }, 'room.photos.', ['kicker: Photographs, small line', 'title: Photographs, heading', 'intro: Photographs, introduction ({count} becomes how many)']),
  ...part('Stay', 'Every room’s page', 'The page of each room', { page: 'deluxe-balcony', id: 'details' }, 'room.notes.', ['kicker: Good to know, small line', 'title: Good to know, heading', 'intro: Good to know, introduction']),
  ...part('Stay', 'Every room’s page', 'Deluxe Bathtub', { page: 'deluxe-bathtub', scope: 'main' }, 'room.panel.', ['listedAs: What the booking page calls the room ({name}) ! BOOKING']),
  ...part('Stay', 'Every room’s page', 'Executive Pool Spa', { page: 'executive-pool-spa', scope: 'main' }, 'room.callout.', ['label: Above the note about the spa tub']),
  ...part('Stay', 'Every room’s page', 'The page of each room', { page: 'deluxe-balcony', scope: 'main' }, 'ui.actions.', ['checkResortAvailability: Booking button', 'askAboutRoom: Link to ask about the room', 'viewAllPhotos: Button to all photographs']),
  ...part('Stay', 'Rooms side by side', 'The rooms on the home page and the rooms page', { scope: mod('RoomStage', 'CompareTable'), link: '#stay' }, 'home.stay.', ['stage.bedroom: Under the photograph of the bed', 'chosenOnBookingPage: How the room is chosen ! BOOKING']),
  ...part('Stay', 'Comparison', 'The table on the rooms page, and the panel the home page’s button opens', { page: 'stay', scope: mod('CompareTable'), link: '#compare' }, 'home.stay.compare.', ['allThree: Above what all three have', 'legend: What the mark means', 'listedNote: Where the figures come from ({date} becomes the date) ! FACT', 'sharedHeading: Above the lines for all three rooms', 'askLink: Link to ask']),
  ...part('Stay', 'Comparison', 'The panel the home page’s button opens', { scope: mod('CompareDrawerHost'), link: '#stay' }, 'home.stay.compare.', ['intro: Under the panel’s heading']),
  ...part('Stay', 'Names of the details', 'The rooms, the comparison and each room’s page', { page: 'stay', scope: 'main' }, 'ui.labels.', ['size: Size', 'guestsPerRoom: Guests', 'outdoors: Outdoors', 'bathing: Bathing', 'inTheRoom: In the room']),
  ...part('Stay', 'Names of the details', 'The rooms, the comparison and each room’s page', { page: 'stay', scope: 'main' }, 'ui.patterns.', ['squareMetres: The size ({n} becomes the number) ! FACT', 'upToAdults: The guests ({n} becomes the number) ! FACT']),
  ...part('Stay', 'Names of the details', 'The rooms, the comparison and each room’s page', { page: 'stay', scope: 'main' }, 'ui.actions.', ['viewRoom: Link to a room']),
  ...part('Stay', 'In the room', 'The comparison and each room’s page', { page: 'deluxe-balcony', scope: 'main' }, 'amenities.', ['air-conditioning.label: In the room, 1 ! FACT', 'private-bathroom.label: In the room, 2 ! FACT', 'refrigerator.label: In the room, 3 ! FACT', 'television.label: In the room, 4 ! FACT', 'hairdryer.label: In the room, 5 ! FACT', 'coffee-tea.label: In the room, 6 ! FACT']),
];

const DINING = [
  ...part('Dining', 'Top of the page', 'Dining page', { page: 'dining', scope: 'main' }, 'dining.', ['heroKicker', 'statement', 'body.0', 'body.1', 'glance.restaurant: At a glance, line 1', 'glance.garden: At a glance, line 2', 'glance.ask: At a glance, line 4', 'askMeals: Button']),
  ...part('Dining', 'Kitchen garden', 'Dining page, and the home page', { page: 'dining', id: 'kitchen-garden' }, 'food.kitchenGarden.points.', ['0: Big sentence on the home page', '1: What grows there', '2: What is made from it', '3: By the season']),
  ...part('Dining', 'Kitchen garden', 'Dining page', { page: 'dining', id: 'kitchen-garden' }, 'dining.garden.', ['kicker', 'title', 'intro', 'growsTitle: Heading beside the first photograph', 'seasonTitle: Heading beside the second photograph', 'seasonLabel: Above the note about the season']),
  ...part('Dining', 'The pavilion', 'Dining page', { page: 'dining', id: 'pavilion' }, 'dining.pavilion.', ['kicker', 'title', 'intro', 'body.0', 'body.1']),
  ...part('Dining', 'Breakfast and meals', 'Dining page', { page: 'dining', id: 'meals' }, 'dining.meals.', ['kicker', 'title', 'intro', 'notes.0: Line 2', 'notes.1: Line 3 ! BOOKING', 'notes.2: Line 4']),
  ...part('Dining', 'Breakfast and meals', 'Dining page', { page: 'dining', id: 'meals' }, 'food.', ['breakfast.value: Line 1, about breakfast ! BOOKING']),
  ...part('Dining', 'Photographs', 'Dining page, the row of photographs that moves', { page: 'dining', scope: mod('HomeReel') }, 'dining.reel.', ['kicker: Heading, set small', 'line: Big line', 'lead', 'hint']),
];

const E = 'Experiences', exp = (section, id, rows, prefix = 'experiences.') => part(E, section, 'Experiences page', { page: 'experiences', ...(id ? { id } : { scope: 'main' }) }, prefix, rows);
const EXPERIENCES = [
  ...exp('Top of the page', null, ['heroKicker', 'statement', 'body.0: First paragraph ! SKY', 'body.1', 'glance.grounds: At a glance, line 1', 'glance.stars: At a glance, line 2 ! SKY', 'glance.pool: At a glance, line 3 ! FACT', 'glance.rooftops: At a glance, line 4 ! FACT', 'glance.ask: At a glance, line 5', 'askTeam: Button']),
  ...exp('Gardens', 'gardens', ['kicker', 'title', 'intro', 'diningLink: Link to the restaurant'], 'experiences.gardens.'),
  ...exp('Gardens', 'gardens', ['gardens-and-pond.name: First heading (also on the home page)', 'gardens-and-pond.description: First text', 'kitchen-garden.name: Second heading', 'kitchen-garden.description: Second text'], 'doing.'),
  ...part(E, 'Photograph with a line', 'Experiences page', { page: 'experiences', scope: mod('StatementBand') }, 'experiences.band.', ['kicker: Small line', 'line: Big line']),
  ...exp('Rooftop', 'rooftop', ['kicker', 'title', 'intro', 'roomLink: Link to the room'], 'experiences.rooftop.'),
  ...exp('Rooftop', 'rooftop', ['private-rooftop.name: Heading of the text (also on the home page)', 'private-rooftop.description: Text ! FACT', 'private-rooftop.notes.value: Small label'], 'doing.'),
  ...exp('Stars', 'stars', ['kicker: Small line above the heading ! SKY', 'title', 'intro: Introduction beside the heading ! SKY', 'plannerHeading: Above the next 30 nights', 'askLink: Link to ask'], 'experiences.stars.'),
  ...exp('Stars', 'stars', ['stargazing.name: Heading of the text (also on the home page)', 'stargazing.description: Text ! SKY', 'stargazing.availability.value: First small label ! SKY', 'stargazing.notes.value: Second small label ! SKY'], 'doing.'),
  ...exp('Stars', 'stars', ['tonight: Next 30 nights: tonight', 'sunset: Next 30 nights: sunset', 'darkFrom: Next 30 nights: when it is dark', 'moon: Next 30 nights: the moon', 'lit: Next 30 nights: how much of the moon ({pct} becomes the number)', 'moonlight.little: Next 30 nights: little moonlight', 'moonlight.some: Next 30 nights: some moonlight', 'moonlight.bright: Next 30 nights: bright moonlight', 'legend: What the star means', 'book: Link for a night ({date} becomes the date)', 'bookTonight: Link for tonight', 'note: Small print under the nights'], 'sky.nights.'),
  ...exp('Pool', 'pool', ['kicker', 'title', 'intro'], 'experiences.pool.'),
  ...exp('Pool', 'pool', ['shared-pool.name: Heading of the text (also on the home page)', 'shared-pool.description: Text ! FACT'], 'doing.'),
  ...exp('Before you plan', null, ['label: Small line', 'text: Text'], 'experiences.plan.'),
];

const PLACES = { 'alcidini-winery': 'Alcidini Winery', granmonte: 'GranMonte', 'wat-pa-phu-hai-long': 'Wat Pa Phu Hai Long', 'khao-yai-national-park': 'Khao Yai National Park', 'tellus-cafe-khaoyai': 'Tellus Cafe' };
const NEARBY = [
  ...part('Nearby', 'Places to visit', 'Home page and location page', { id: 'around' }, 'home.nearby.', ['kicker', 'title.rest: Heading (in English it follows the italic “Around”)', 'intro', 'locationLink: Link to the location page']),
  ...part('Nearby', 'Places to visit', 'Home page and location page', { id: 'around' }, 'around.', Object.entries(PLACES).flatMap(([id, n]) => [`${id}.name: ${n}, its name ! NAME`, `${id}.blurb: ${n}, about it`])),
  ...part('Nearby', 'Places to visit', 'Home page and location page', { id: 'around' }, 'home.places.', ['count.other: How many are shown ({count} becomes the number)', 'count.one: When only one is shown ({count} becomes the number)', 'link.website: Link to a place’s website', 'link.facebook: Link to a place’s Facebook page', 'note: Under the list ! ADDRESS']),
  ...part('Nearby', 'Places to visit', 'Home page and location page, the filters', { id: 'around', scope: '#around button' }, 'home.places.', ['all: Filter: all', 'groups.vineyards: Filter: vineyards', 'groups.temples: Filter: temples', 'groups.nature: Filter: nature', 'groups.cafes: Filter: cafés']),
  ...part('Nearby', 'Places to visit', 'Home page and location page, over the name of a place', { id: 'around', scope: '#around li' }, 'home.places.kinds.', ['vineyards: Kind: vineyard', 'temples: Kind: temple', 'nature: Kind: nature', 'cafes: Kind: café']),
  ...part('Nearby', 'Location page: top', 'Location page', { page: 'location', scope: 'main' }, 'location.', ['heroKicker', 'statement: Opening sentence ! ADDRESS', 'body.0: First paragraph ! ADDRESS', 'body.1', 'glance.address: At a glance, line 1 ({address} becomes the address)', 'glance.notInPark: At a glance, line 2 ! ADDRESS', 'glance.maps: At a glance, line 3', 'glance.call: At a glance, line 4']),
  ...part('Nearby', 'Location page: address', 'Location page', { page: 'location', id: 'address' }, 'location.address.', ['kicker', 'title', 'intro']),
  ...part('Nearby', 'Location page: arrival', 'Location page', { page: 'location', id: 'arrival' }, 'location.arrival.', ['kicker', 'title', 'intro', 'receptionTitle: Heading beside the photograph', 'receptionBody.0: First paragraph', 'receptionBody.1: Second paragraph', 'questionsHeading: Above the questions']),
];

const GALLERY = part('Gallery', 'Gallery page', 'Gallery page', { page: 'gallery', scope: 'main' }, 'gallery.', ['heroKicker', 'statement', 'body.0', 'glance.count: At a glance, line 1 ({count} becomes how many)', 'glance.rooms: At a glance, line 2', 'glance.ask: At a glance, line 3', 'countMany: How many are shown ({count} becomes the number)', 'countOne: When only one is shown ({count} becomes the number)'])
  .concat(part('Gallery', 'Gallery page', 'Gallery page, the filters', { page: 'gallery', id: 'photographs' }, 'ui.gallery.', ['all: Filter: all', 'rooms: Filter: rooms', 'rooftops: Filter: rooftops', 'gardens: Filter: gardens', 'dining: Filter: dining', 'experiences: Filter: around the resort']));

/** The questions: [id, what it asks about, how many answers there are, lock]. */
const FAQ = [['check-in-out', 'Check-in and check-out', 2, 'BOOKING'], ['pets', 'Pets', 1, 'BOOKING'], ['bathtub-spa-tub-pool', 'Bathtub, spa tub, pool', 2, 'FACT'], ['rooftop-access', 'The rooftops', 2, 'FACT'], ['children-extra-beds', 'Children and extra beds', 2, 'BOOKING'], ['breakfast', 'Breakfast', 1, 'BOOKING'], ['restaurant', 'The restaurant', 2], ['how-booking-works', 'How booking works', 3, 'BOOKING'], ['cancellation-payment', 'Cancellation and payment', 2, 'BOOKING'], ['groups', 'Groups', 2], ['getting-there', 'Getting there', 2], ['national-park', 'The national park', 1], ['parking', 'Parking', 2, 'BOOKING'], ['activities', 'What there is to do', 2], ['stargazing', 'Stargazing', 2, 'SKY'], ['wifi', 'Wi-Fi', 2, 'BOOKING'], ['access-needs', 'Steps and getting around', 2]];
const CONTACT = [
  ...part('Contact & FAQs', 'Contact page: top', 'Contact page', { page: 'contact', scope: 'main' }, 'contact.', ['heroKicker', 'statement', 'body.always: First paragraph', 'body.draft: Second paragraph ! SENDS', 'glance.phone: At a glance, line 1 ({phone} becomes the number)', 'glance.line: At a glance, line 2 ({id} becomes the LINE name)', 'glance.facebook: At a glance, line 3', 'glance.draft: At a glance, line 4 ! SENDS', 'glance.notReservation: At a glance, line 5 ! BOOKING', 'glance.rates: At a glance, line 6 ! BOOKING']),
  ...part('Contact & FAQs', 'Contact page: talk to the resort', 'Contact page', { page: 'contact', id: 'talk' }, 'contact.talk.', ['kicker', 'title', 'intro']),
  ...part('Contact & FAQs', 'Contact page: enquiry', 'Contact page', { page: 'contact', id: 'enquiry' }, 'contact.', ['enquiry.kicker: Small line above the heading', 'enquiry.title: Heading', 'enquiry.intro.draft: Introduction beside the heading ! SENDS', 'form.heading: Above the form', 'form.steps.one: Step 1 ! SENDS', 'form.steps.two: Step 2 ! SENDS', 'form.about: First question', 'form.stayDetails: Above the details of a stay', 'form.groupDetails: Above the details of a group', 'form.room: Room', 'form.noPreference: Room: no preference', 'form.guests: Number of guests', 'form.datesHint: Under the dates', 'form.messageHint: Under the message ! LEGAL', 'form.draftNote: Under the form ! SENDS', 'form.privacyLead: Before the privacy link ! LEGAL', 'form.privacyLink: The privacy link ! LEGAL', 'form.copiedHeading: Once copied, heading ! SENDS', 'form.copiedBody: Once copied, text ! SENDS', 'form.openLine: Once copied, link to LINE', 'form.openFacebook: Once copied, link to Facebook']),
  ...part('Contact & FAQs', 'Contact page: enquiry', 'Contact page', { page: 'contact', id: 'enquiry' }, 'ui.', ['labels.enquiryStay: First question, a stay', 'labels.enquiryDining: First question, dining', 'labels.enquiryGroup: First question, a group', 'labels.enquiryGeneral: First question, something else', 'labels.name: Name', 'labels.replyChannel: How to reply', 'labels.message: Message', 'labels.optional: Beside a field that may stay empty', 'actions.copyEnquiry: Button that copies the message ! SENDS']),
  ...part('Contact & FAQs', 'Contact page: enquiry', 'Contact page', { page: 'contact', id: 'enquiry', scope: `#enquiry :is(${mod('Segmented')})` }, 'ui.labels.', ['phone: Reply by phone', 'email: Reply by email']),
  ...part('Contact & FAQs', 'Contact page: enquiry', 'Contact page', { page: 'contact', id: 'enquiry', scope: `#enquiry :is(${mod('Field')})` }, 'contact.form.', ['phoneField: Phone', 'emailField: Email']),
  ...part('Contact & FAQs', 'Address and contact cards', 'Home page, location page and contact page', { scope: mod('Panel'), link: '#arrive' }, 'home.arrive.', ['address.label: Above the address', 'address.copy: Button that copies it', 'address.copied: The same button once copied', 'address.share: Button that shares it', 'address.openInMaps: Link to the map', 'address.mapsNote: Under the map link', 'talk.label: Above the phone number', 'talk.facebook: Button to Facebook', 'talk.enquiry: Button to the enquiry', 'talk.enquiryNote: Under the buttons ! BOOKING']),
  ...part('Contact & FAQs', 'FAQ page: top', 'FAQ page', { page: 'faq', scope: 'main' }, 'faq.', ['heroKicker', 'statement', 'body.0', 'search.label: Search box', 'search.countOne: One question found ({count} becomes the number)', 'search.countMany: How many questions ({count} becomes the number)', 'search.none: Nothing found', 'groups.stay: Group 1', 'groups.rooms: Group 2', 'groups.booking: Group 3', 'groups.dining: Group 4', 'groups.arrival: Group 5', 'groups.property: Group 6', 'ask.kicker: Last part, small line', 'ask.heading: Last part, heading', 'ask.lead: Last part, text']),
  ...FAQ.flatMap(([id, about, n, lock]) => part('Contact & FAQs', 'Questions', about, { page: 'faq', id }, `answers.${id}.`, [`question: ${about}: the question${lock ? ` ! ${lock}` : ''}`, ...Array.from({ length: n }, (_, i) => `answer.${i}: ${about}: the answer${n > 1 ? `, paragraph ${i + 1}` : ''}${lock ? ` ! ${lock}` : ''}`), ...(id === 'national-park' ? [] : [`link.label: ${about}: the link`])])),
];

const EVERY = 'Every page';
const SHARED = [
  ...part('Shared', 'Menu and foot', EVERY, { scope: '#site-header a, #site-header button, #site-footer a' }, 'ui.nav.', ['stay: Stay', 'dining: Dining', 'experiences: Experiences', 'location: Location', 'explore: Explore (opens the rest)', 'gallery: Gallery', 'story: Our story', 'faq: FAQ', 'contact: Contact', 'privacy: Privacy', 'terms: Terms']),
  ...part('Shared', 'Menu and foot', EVERY, { scope: '#site-footer' }, 'ui.', ['footer.resort: Foot, first column', 'footer.practical: Foot, second column', 'labels.address: Foot, above the address', 'labels.language: Foot, above the languages', 'patterns.copyright: Copyright line ({year} becomes the year) ! LEGAL', 'actions.backToTop: Link back to the top']),
  ...part('Shared', 'Menu and foot', EVERY, { scope: '#site-footer p' }, 'ui.', ['footer.talk: Foot, above the phone numbers']),
  ...part('Shared', 'Menu and foot', EVERY, { scope: '#site-footer' }, 'sky.', ['localTimeLabel: Above the time at the resort', 'sunsetLabel: Above today’s sunset', 'sunsetAbout: Today’s sunset ({time} becomes the time)', 'moonTonight: Above tonight’s moon']),
  ...part('Shared', 'The hour at the resort', EVERY, {}, 'sky.', ['localTime: The time ({time} becomes the time)', 'sunsetToday: Today’s sunset in one line ({time} becomes the time)', 'phases.new: Moon 1', 'phases.waxing-crescent: Moon 2', 'phases.first-quarter: Moon 3', 'phases.waxing-gibbous: Moon 4', 'phases.full: Moon 5', 'phases.waning-gibbous: Moon 6', 'phases.last-quarter: Moon 7', 'phases.waning-crescent: Moon 8']),
  ...part('Shared', 'Buttons and links', EVERY, {}, 'ui.', ['actions.checkAvailability: Booking button at the top', 'actions.call: Call button', 'patterns.callOn: Link that calls ({phone} becomes the number)', 'patterns.secondNumber: The second number ({phone} becomes it)', 'actions.openInMaps: Link to the map', 'actions.contactResort: Link to the contact page', 'actions.menu: Menu button (phone)', 'actions.close: Close button']),
  ...part('Shared', 'Buttons and links', EVERY, { scope: mod('StickyActions') }, 'ui.actions.', ['rooms: Rooms button (phone)']),
  ...part('Shared', 'Buttons and links', 'Dining page, contact page and others', { page: 'contact' }, 'ui.actions.', ['chatOnLine: Button to LINE']),
  ...part('Shared', 'Buttons and links', 'Contact page and FAQ page', { page: 'contact', scope: mod('ContactActions') }, 'ui.actions.', ['contactOnFacebook: Button to Facebook']),
  ...part('Shared', 'Buttons and links', 'The page of each room', { page: 'deluxe-balcony' }, 'ui.actions.', ['callResort: Button that calls the resort']),
  ...part('Shared', 'Buttons and links', 'Every page but the home page', { page: 'dining', scope: 'main' }, 'ui.terms.', ['atAGlance: Above the short list beside the first text']),
  ...part('Shared', 'Plan your stay', 'The panel the booking buttons open, and the home page', { scope: mod('PlannerDrawer', 'StayPlanner') }, 'ui.', ['planner.title: Heading', 'planner.lead: Introduction ! BOOKING', 'terms.arrival: Arrival', 'terms.departure: Departure', 'terms.adults: Adults', 'actions.browseRates: Button to the booking page', 'planner.nights: Before the length of the stay', 'planner.nightOne: One night', 'planner.nightMany: Several nights ({n} becomes the number)', 'planner.help: Small print ! BOOKING', 'planner.questions: Before the link to the contact page']),
  ...part('Shared', 'Foot of the pages', 'The last band of most pages', { scope: CLOSING }, 'home.closing.', ['heading: Small heading', 'line.first: Big line, first half', 'line.second: Big line, second half', 'availability: Booking button', 'rooms: Second button', 'bookingNote: Under the buttons ! BOOKING', 'review.figure: Google’s rating ! GOOGLE']),
  ...part('Shared', 'Names of the pages', 'At the top of each page, and on the page for a wrong address', { page: 'dining', scope: 'main' }, 'ui.', ['nav.home: Home', 'pageNames.dining: Dining']),
  ...['stay', 'experiences', 'location', 'gallery', 'contact', 'faq', 'privacy', 'terms'].flatMap((p) => part('Shared', 'Names of the pages', 'At the top of the page, and on the page for a wrong address', { page: p, scope: mod('Breadcrumbs', 'NotFoundView') }, 'ui.pageNames.', [`${p}: ${{ stay: 'Rooms', experiences: 'Experiences', location: 'Location', gallery: 'Gallery', contact: 'Contact', faq: 'FAQ', privacy: 'Privacy', terms: 'Terms' }[p]}`])),
  ...part('Shared', 'Name and address', 'The page somebody sees at an address that does not exist', { page: 'not-found', scope: 'main' }, '', ['ui.names.resortFull: The resort’s name ! NAME']),
  ...part('Shared', 'Name and address', 'Location page', { page: 'location' }, '', ['site.address.value: Address ! ADDRESS']),
];

/** "Keep reading" at the foot of each page: links to the other pages, in the order they stand. */
const ONWARD = [['stay', 'Stay', 'Rooms page', 5], ...Object.entries(ROOMS).map(([r, n]) => [r, 'Stay', n, 5]), ['dining', 'Dining', 'Dining page', 4], ['experiences', E, 'Experiences page', 5], ['gallery', 'Gallery', 'Gallery page', 5], ['location', 'Nearby', 'Location page', 5], ['contact', 'Contact & FAQs', 'Contact page', 4], ['faq', 'Contact & FAQs', 'FAQ page', 5], ['privacy', 'Other pages', 'Privacy page', 3], ['terms', 'Other pages', 'Terms page', 4]]
  .flatMap(([page, tab, name, n]) => part(tab, 'Keep reading', `${name}, near the foot`, { page, scope: '[class*="__onward"]' }, `links.${ROOMS[page] ? 'room-' : ''}${page}.`, Array.from({ length: n }, (_, i) => `${i}.anchor: ${name}, link ${i + 1}`)));

/** What Google and a shared link show, and the main title each page has for Google. */
const SEO = Object.entries({ home: 'Home', stay: 'Rooms', ...ROOMS, dining: 'Dining', experiences: 'Experiences', gallery: 'Gallery', location: 'Location', contact: 'Contact', faq: 'FAQ' }).flatMap(([page, name]) => {
  const key = `seo.${ROOMS[page] ? 'room-' : ''}${page}.`, lock = page === 'experiences' ? ' ! SKY' : '';
  return [...part('SEO', name, 'What Google and a shared link show', { page, kind: 'seo', type: 'title' }, key, [`title: Title (50 to 60 letters is best)${lock}`]), ...part('SEO', name, 'What Google and a shared link show', { page, kind: 'seo', type: 'description' }, key, [`description: Description (140 to 160 letters is best)${lock}`]), ...(page === 'home' ? [] : part('SEO', name, `${name} page, over the first photograph`, { page, scope: 'main' }, key, [`h1: The page’s main title${lock}`]))];
});

const OTHER = [...part('Other pages', 'Wrong address', 'The page somebody sees at an address that does not exist', { page: 'not-found', scope: 'main' }, '', ['lost.h1: Heading', 'ui.messages.notFoundBody: Text', 'ui.actions.backToHome: Button']), ...['privacy', 'terms'].flatMap((page) => part('Other pages', page === 'privacy' ? 'Privacy' : 'Website terms', page === 'privacy' ? 'Privacy page' : 'Terms page', { page, scope: 'main' }, `seo.${page}.`, ['h1: The page’s main title ! LEGAL']))];
/** Privacy and terms, as the live website shows them: a block with a condition is listed when it holds there. */
const HOLDS = new Set(['official', 'analytics-on', 'delivery-off', 'host-github-pages']);
const legal = (texts) => ['privacy', 'terms'].flatMap((page) => [...texts.keys()].filter((k) => k.startsWith(`${page}.`) && !/\.id$|\.when\.\d+$|\.preview(\.|$)|\.contents$/.test(k)).flatMap((k) => {
  const seg = k.split('.'), block = /^(.*\.(?:blocks|glance)\.\d+)\./.exec(k)?.[1];
  for (let i = 0; block && texts.has(`${block}.when.${i}`); i++) if (!HOLDS.has(texts.get(`${block}.when.${i}`).en)) return [];
  if (/GA_|_ga_/.test(texts.get(k).en)) return [];   // names a cookie that carries the measurement number: filled in when the website is built
  const n = (i) => Number(seg[i]) + 1, say = seg[1] === 'glance' ? `At a glance, line ${n(2)}` : seg[1] === 'sections' ? (seg[3] === 'heading' ? `${texts.get(k).en}: heading` : `${texts.get(`${page}.sections.${seg[2]}.heading`).en}: ${seg[5] === 'list' ? `list ${n(6)}` : `text ${n(4)}`}`) : seg[1] === 'contact' ? `Last part: ${seg.at(-1)}` : seg[1] === 'intro' ? 'Introduction' : 'Small line at the top';
  return [{ key: k, tab: 'Other pages', section: page === 'privacy' ? 'Privacy' : 'Website terms', where: page === 'privacy' ? 'Privacy page' : 'Terms page', label: say, paths: at(PAGES[page]), scope: 'main', lock: LOCK.LEGAL }];
}));

/** The word English sets in italics, by the text it stands in. */
const ITALIC = { 'home.hero.line.second': 'home.hero.line.accent', 'home.setting.statement.text': 'home.setting.statement.accent', 'home.setting.band.line.text': 'home.setting.band.line.accent', 'home.reel.line': 'home.reel.accent', 'home.closing.line.second': 'home.closing.line.accent', 'food.kitchenGarden.points.0': 'home.table.accent', 'dining.reel.line': 'dining.reel.accent', ...Object.fromEntries(['contact', 'dining', 'experiences', 'faq', 'gallery', 'location', 'stay'].map((p) => [`${p}.statement`, `${p}.accent`])) };

/** Single texts of a list above that are locked although their neighbours are open. */
const ALSO = {
  'home.setting.statementMore': 'FACT', 'home.setting.band.kicker': 'FACT', 'home.stay.intro': 'FACT', 'room.others.lead': 'FACT', 'seo.room-deluxe-balcony.description': 'FACT', 'seo.room-deluxe-bathtub.description': 'FACT', 'seo.room-executive-pool-spa.description': 'FACT',
  'answers.groups.answer.1': 'BOOKING', 'answers.getting-there.answer.1': 'ADDRESS', 'answers.national-park.answer.0': 'ADDRESS', 'answers.activities.answer.0': 'SKY', 'answers.access-needs.answer.1': 'LEGAL',
  'links.location.4.anchor': 'NAME', 'seo.dining.description': 'BOOKING', 'seo.location.description': 'ADDRESS',
};
/** How many letters fit where the page keeps words on one line: the menu, buttons, filters, names of fields. Longer words would
 *  push the page apart or be cut. The first line that fits a key counts. Tried from 375 to 1440 wide with every text at its
 *  longest, and with the words that share a line (the menu, the bar at the foot of a phone) all at their longest together. */
const SHORT = [
  [/^ui\.actions\.call$/, 8], [/^ui\.labels\.optional$|^sky\.nights\.tonight$/, 9], [/^ui\.actions\.rooms$|^ui\.nav\.(stay|dining|location|explore)$/, 10], [/^ui\.nav\.experiences$/, 11], [/^ui\.actions\.menu$/, 12], [/^contact\.form\.guests$/, 14],
  [/^home\.nearby\.title\.rest$|^ui\.footer\.resort$/, 16], [/^ui\.terms\.adults$|^ui\.actions\.checkAvailability$|^home\.hero\.line\.(first|second)$/, 18],
  [/^ui\.nav\.|^contact\.form\.(room|phoneField|emailField)$|^ui\.labels\.(name|message)$/, 20],
  [/^ui\.(terms\.(arrival|departure|adults)|footer\.\w+)$|^home\.rooftop\.viewRoom$|^sky\.nights\.lit$/, 24],
  [/^contact\.form\.about$|^home\.rooftop\.hint$|^sky\.sunsetToday$/, 36], [/^sky\.phases\.|^ui\.actions\.contactResort$/, 28],
  [/^sky\.(localTime|nights\.moonlight\.\w+)$|^gallery\.count|^faq\.search\.count|^home\.places\.count\.|^home\.closing\.heading$/, 30],
  [/^ui\.(actions|gallery|pageNames)\.|^home\.places\.(all|groups\.)|^home\.arrive\.(address\.(copy|copied|share|openInMaps)|talk\.(facebook|enquiry))$|^home\.closing\.(availability|rooms)$|(askMeals|askTeam|closingSecondary|viewRoom|compare|reel\.open|stops\.\w+)$/, 30],
];

let last = null;
export const site = contentSite({
  name: 'Phukumhom Resort Khao Yai',
  url: 'https://www.phukumhom.com/',
  schema: 'phukumhom.content/1',
  // the words this resort never uses: scripts/check-content.mjs has the same list
  forbid: [
    { re: /\b(luxur(y|ious|iously)|world[- ]class|nestl(e|ed|es|ing)|hidden\s+gems?|paradise|jacuzzis?|villas?)\b/i, say: 'a word this website never uses' },
    { re: /หรูหรา|ระดับโลก|อ่างสปา/, say: 'a word this website never uses' },
    { re: /ภูคาหอม|\u0e4d\u0e32/, say: 'the name is written ภูคำหอม, with ำ as one letter' },
  ],
  modules: [
    ...['hero', 'setting', 'stay', 'rooftop', 'table', 'grounds', 'reel', 'nearby', 'arrive', 'closing'].map((n) => [`${H}${n}.ts`, 'copy', `home.${n}`]), [H + 'nearby.ts', 'places', 'home.places'],
    ...['stay', 'room', 'dining', 'experiences', 'sky', 'gallery', 'location', 'contact', 'faq'].map((n) => [`${P}${n}.ts`, 'copy', n]),
    [C + 'rooms.ts', 'rooms', 'rooms'], [C + 'rooms.ts', 'amenities', 'amenities'], [C + 'dining.ts', 'dining', 'food'], [C + 'experiences.ts', 'experiences', 'doing'], [C + 'nearby.ts', 'nearby', 'around'], [C + 'faq.ts', 'faq', 'answers'],
    [C + 'seo.ts', 'seo', 'seo'], [C + 'seo.ts', 'internalLinks', 'links'], [C + 'seo.ts', 'notFoundSeo', 'lost'], ['src/i18n/ui.ts', 'ui', 'ui'], [C + 'site.ts', 'site', 'site'], [P + 'legal.ts', 'privacy', 'privacy'], [P + 'legal.ts', 'terms', 'terms'],
  ],
  pages: Object.entries(PAGES).filter(([id]) => id !== 'not-found').map(([id, p]) => ({ id, ...at(p) })),
  list(texts) {
    if (!texts) return last;
    const italic = (r) => { const w = texts.get(ITALIC[r.key])?.en; return w && texts.get(r.key)?.en.includes(w) ? { ...r, label: `${r.label} (“${w}” is in italics in English while it stays exactly so)` } : r; };
    return (last = [...HOME, ...STAY, ...DINING, ...NEARBY, ...GALLERY, ...CONTACT, ...OTHER, ...legal(texts), ...EXPERIENCES, ...SHARED, ...ONWARD, ...SEO].map(italic).map((r) => {
      const short = SHORT.find(([re]) => re.test(r.key))?.[1];
      return { ...r, ...(short ? { short } : {}), ...(ALSO[r.key] ? { lock: LOCK[ALSO[r.key]] } : {}) };
    }));
  },
});
