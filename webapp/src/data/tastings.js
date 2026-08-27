// Ported from the Claude Design prototype's Component.T array — same copy, same numbers.
export const TASTINGS = [
  {
    id: 'malvazija', title: 'Malvazija, straight from the amphora', winery: 'Dvor Brajković', host: 'Ivana',
    place: 'Rovinjsko Selo', region: 'Istria', dist: '9 km', price: 38, dur: '90 min', size: '2–8 guests',
    rating: '4.9', reviews: 128, grape: 'Malvazija', pickup: 'Rovinj old town',
    langs: 'Hosted in Croatian, English, Italian',
    blurb: 'Six amphorae in a stone cellar under an olive grove, and the family who has filled them since 1974.',
    long: 'Ivana pours four Malvazijas side by side — steel, acacia, amphora, and one left on its skins for a hundred days — so you can taste what the vessel does to a grape. You sit at the long table in the cellar itself, cool and dim even in August, while she opens bottles and answers whatever you ask.',
    food: 'Bread, olive oil pressed forty metres away, Istrian cheese, and a plate of pršut. Enough that you will not need lunch after.',
    transport: 'Eighteen minutes inland from Rovinj, the last stretch on an unlit gravel track.',
    cancel: 'Free cancellation until 24 hours before.',
    wines: [
      { name: 'Malvazija, steel', note: 'Green almond, sea salt' },
      { name: 'Malvazija, acacia', note: 'Quince, beeswax' },
      { name: 'Malvazija, amphora', note: '100 days on skins' },
      { name: 'Teran, 2021', note: 'Iron, sour cherry' },
    ],
    slots: [
      { time: '11:00', left: '4 seats' },
      { time: '14:30', left: '6 seats' },
      { time: '17:00', left: '2 seats' },
      { time: '19:30', left: 'Full', full: true },
    ],
    wineryMeta: 'Founded 1974 · 4.5 ha · 11 000 bottles a year · Organic since 2016',
    wineryStory: 'Three generations on the same slope above Rovinj: Ivana runs the cellar, her father still prunes, her son bottles. Nothing here is filtered and nothing is hurried — the amphorae came in 2016 after a summer spent in Georgia, and they have not gone back to steel-only since.',
    reviewList: [
      { stars: '5.0', who: 'Marta, Warsaw', text: 'Ivana opened a fifth bottle that was not on the list because we asked what she drinks at home. Two hours went somewhere.' },
      { stars: '4.8', who: 'Tom, Melbourne', text: 'Book the transfer. The track in the dark is not a road you want to meet after four glasses.' },
    ],
    alt: [
      { title: 'Harvest morning — pick, then taste', dur: '4 h', size: '2–6 guests', price: 75 },
      { title: 'Olive oil and Malvazija, short pour', dur: '45 min', size: '2–10 guests', price: 22 },
    ],
  },
  {
    id: 'grk', title: 'Grk of Lumbarda, grown in sand', winery: 'Podrum Marinović', host: 'Ana',
    place: 'Lumbarda, Korčula', region: 'Korčula', dist: '12 km', price: 32, dur: '75 min', size: '2–10 guests',
    rating: '4.9', reviews: 74, grape: 'Grk', pickup: 'Korčula town gate',
    langs: 'Hosted in Croatian, English, German',
    blurb: 'A white grape with no pollen of its own, grown in sand on one bay of one island and almost nowhere else on earth.',
    long: 'Grk has only female flowers, so every third row is Plavac planted to pollinate it. Ana explains this standing barefoot in the sand between them, then pours three Grks and a rosé in the courtyard while the afternoon boats go past. Bring a hat — the vineyard has no shade at all.',
    food: 'Salted anchovies, capers off the wall, sheep cheese, and warm bread with the season’s first oil.',
    transport: 'Four kilometres from Korčula town — flat, bikeable, and the bus stops outside the gate.',
    cancel: 'Free cancellation until 24 hours before.',
    wines: [
      { name: 'Grk, 2023', note: 'Bitter lemon, sage' },
      { name: 'Grk, barrel', note: 'Wax, saline' },
      { name: 'Rosé of Plavac', note: 'Watermelon rind' },
      { name: 'Prošek, chilled', note: 'Dessert, one glass' },
    ],
    slots: [
      { time: '11:30', left: '8 seats' },
      { time: '15:00', left: '5 seats' },
      { time: '18:30', left: '3 seats' },
      { time: '20:00', left: 'Full', full: true },
    ],
    wineryMeta: 'Founded 1936 · 2.1 ha of sand · 6 000 bottles a year · Four rows of Plavac for pollen',
    wineryStory: 'The Marinović family has worked the same sandy bay since the thirties, when Grk was farm wine and nobody outside Lumbarda had heard of it. Ana came back from a hotel job in Vienna to take the cellar over and has spent six years convincing sommeliers that a grape with no pollen is worth the trouble.',
    reviewList: [
      { stars: '5.0', who: 'Sophie, Lyon', text: 'We cycled out, tasted four wines in the sand, and swam on the way back. Perfect afternoon of the whole trip.' },
      { stars: '4.9', who: 'Dan, Dublin', text: 'Ana is a walking encyclopedia and never once made us feel stupid for asking.' },
    ],
    alt: [
      { title: 'Sand, sea, and four glasses at sunset', dur: '2 h', size: '2–6 guests', price: 48 },
      { title: 'Quick pour on the way to the ferry', dur: '30 min', size: '1–4 guests', price: 16 },
    ],
  },
  {
    id: 'plavac', title: 'Plavac Mali on the Dingač slopes', winery: 'Konoba Lučić', host: 'Marin',
    place: 'Potomje, Pelješac', region: 'Pelješac', dist: '38 km', price: 45, dur: '2 h', size: '2–6 guests',
    rating: '4.8', reviews: 96, grape: 'Plavac Mali', pickup: 'Orebić ferry pier',
    langs: 'Hosted in Croatian, English',
    blurb: 'A vertical of four vintages on the steepest vineyard in Croatia, tasted where the sea glare comes back up into the vines.',
    long: 'The slope runs at forty-five degrees to the water and Marin walks you up ten minutes of it before anyone drinks anything. That is the point: the heat, the white stone and the light off the channel are all in the glass afterwards. Four vintages, an anchovy plate, and a chair in the shade if you need one.',
    food: 'Anchovies, capers, hard sheep cheese, and dark bread. Ask for the smoked figs.',
    transport: 'An hour from Dubrovnik, two from Split; the road ends at the cellar door.',
    cancel: 'Free cancellation until 48 hours before.',
    wines: [
      { name: 'Plavac Mali, 2022', note: 'Fig, dried herb' },
      { name: 'Dingač, 2019', note: 'Carob, tar' },
      { name: 'Dingač, 2016', note: 'Opening now' },
      { name: 'Prošek', note: 'Dessert, poured cold' },
    ],
    slots: [
      { time: '10:30', left: '2 seats' },
      { time: '13:00', left: '4 seats' },
      { time: '16:30', left: '6 seats' },
      { time: '18:00', left: 'Full', full: true },
    ],
    wineryMeta: 'Founded 1961 · 3.2 ha at 45° · 9 000 bottles a year · Everything picked by hand',
    wineryStory: 'Marin’s grandfather terraced the Dingač slope with a mule and a crowbar. Nothing mechanical has ever been up there and nothing ever will be; the family picks the whole harvest by hand in September, carrying crates down a path they will happily show you.',
    reviewList: [
      { stars: '5.0', who: 'Anja, Berlin', text: 'Climbing the slope first changes how the wine tastes. I did not expect that to be literally true.' },
      { stars: '4.7', who: 'Greg, Toronto', text: 'Two hours flew. Take the transfer — the road back is all switchbacks.' },
    ],
    alt: [
      { title: 'Vertical of six, in the barrel room', dur: '2.5 h', size: '2–4 guests', price: 68 },
      { title: 'Sunset pour on the terrace', dur: '1 h', size: '2–8 guests', price: 30 },
    ],
  },
  {
    id: 'bogdanusa', title: 'Bogdanuša at sunset, Hvar', winery: 'Vinarija Stipetić', host: 'Petra',
    place: 'Jelsa, Hvar', region: 'Hvar', dist: '24 km', price: 40, dur: '90 min', size: '2–8 guests',
    rating: '4.8', reviews: 111, grape: 'Bogdanuša', pickup: 'Jelsa harbour',
    langs: 'Hosted in Croatian, English, French',
    blurb: 'An island white once poured only at church feasts, drunk on a terrace above the Stari Grad plain.',
    long: 'The name means gift of God, and for centuries it was kept for feast days. Petra pours it young and cold, then a barrel version, then the Plavac her uncle makes, on a terrace that looks down the oldest continuously farmed field in Europe. Come for the last slot; the light does half the work.',
    food: 'Lavender honey, goat cheese, olives cured in the cellar, and gregada if you book the long version.',
    transport: 'Twenty minutes from Stari Grad ferry; a taxi from Hvar town is about thirty euro.',
    cancel: 'Free cancellation until 24 hours before.',
    wines: [
      { name: 'Bogdanuša, 2024', note: 'Lemon blossom, chalk' },
      { name: 'Bogdanuša, barrel', note: 'Dried pear' },
      { name: 'Plavac Mali', note: 'From the plain' },
      { name: 'Rakija, herbal', note: 'One small glass' },
    ],
    slots: [
      { time: '12:00', left: '6 seats' },
      { time: '16:00', left: '4 seats' },
      { time: '19:00', left: '2 seats' },
      { time: '20:30', left: 'Full', full: true },
    ],
    wineryMeta: 'Founded 1988 · 5.8 ha on the plain · 14 000 bottles a year · UNESCO field',
    wineryStory: 'The vines sit inside the Stari Grad plain, divided by dry stone walls the Greeks laid out in the fourth century BC. Petra is the second generation to bottle here and treats Bogdanuša as the island’s real signature, whatever the mainland says about Plavac.',
    reviewList: [
      { stars: '4.9', who: 'Ines, Ljubljana', text: 'The 19:00 slot with the light going down over the plain. Nothing else on Hvar came close.' },
      { stars: '4.6', who: 'Paul, Utrecht', text: 'Small, personal, no bus groups. Petra remembered we had a nine-year-old and brought juice.' },
    ],
    alt: [
      { title: 'Supper on the terrace, five wines', dur: '3 h', size: '2–6 guests', price: 72 },
      { title: 'Walk the stone walls, then taste', dur: '2 h', size: '2–8 guests', price: 46 },
    ],
  },
  {
    id: 'grasevina', title: 'Graševina and the river light', winery: 'Kuća Ilić', host: 'Josip',
    place: 'Kutjevo', region: 'Slavonia', dist: '210 km', price: 28, dur: '2 h', size: '2–12 guests',
    rating: '4.7', reviews: 58, grape: 'Graševina', pickup: 'Požega station',
    langs: 'Hosted in Croatian, English',
    blurb: 'Inland Croatia, oak barrels the size of a room, and the country’s everyday white taken seriously.',
    long: 'The cellars at Kutjevo have been in use since 1232 and the barrel hall still smells of it. Josip pours five Graševinas from bone-dry to late harvest and explains, patiently, why the grape is underestimated everywhere except the room you are standing in.',
    food: 'Kulen, smoked river fish, sheep cheese, and a bowl of paprika stew if you stay past the fifth glass.',
    transport: 'Two hours east of Zagreb by car, or the train to Pleternica and a short taxi.',
    cancel: 'Free cancellation until 24 hours before.',
    wines: [
      { name: 'Graševina, dry', note: 'Apple, white pepper' },
      { name: 'Graševina, barrel', note: 'Hazelnut' },
      { name: 'Late harvest', note: 'Honeyed, cold' },
      { name: 'Frankovka', note: 'Red, served chilled' },
    ],
    slots: [
      { time: '10:00', left: '10 seats' },
      { time: '13:30', left: '8 seats' },
      { time: '16:00', left: '6 seats' },
      { time: '19:00', left: '4 seats' },
    ],
    wineryMeta: 'Founded 1904 · 12 ha · 40 000 bottles a year · Cellar in use since 1232',
    wineryStory: 'Kutjevo is where Graševina became Croatia’s workhorse white, and the Ilić family has bottled inside the old cellar network for four generations. Josip keeps a bottle of his grandfather’s 1974 on the shelf, unopened, as an argument that the grape ages.',
    reviewList: [
      { stars: '4.8', who: 'Nina, Vienna', text: 'Worth the drive inland. Five wines, two hours, and a lesson in a grape I had written off.' },
      { stars: '4.5', who: 'Ben, Chicago', text: 'Bring a jacket — the barrel hall is cold in August, which is the whole point.' },
    ],
    alt: [],
  },
];

export const REGIONS = [
  { name: 'Istria', count: '24 cellars', grape: 'Malvazija' },
  { name: 'Pelješac', count: '17 cellars', grape: 'Plavac Mali' },
  { name: 'Korčula', count: '9 cellars', grape: 'Grk' },
  { name: 'Hvar', count: '12 cellars', grape: 'Bogdanuša' },
  { name: 'Slavonia', count: '31 cellars', grape: 'Graševina' },
];

export const NEARBY_IDS = ['malvazija', 'grk', 'bogdanusa'];
export const FEATURED_ID = 'plavac';
export const MAP_PINS = [
  { id: 'malvazija', top: '12%', left: '16%' },
  { id: 'grk', top: '46%', left: '58%' },
  { id: 'plavac', top: '68%', left: '28%' },
  { id: 'bogdanusa', top: '30%', left: '72%' },
];

export const FILTERS = ['Free today', 'Under €35', 'Family cellars', 'Groups of 8+'];
export const TRANSFER_PRICE = 15;

export function eur(n) {
  return '€' + n;
}

export function findTasting(id) {
  return TASTINGS.find((x) => x.id === id) || TASTINGS[0];
}

export function capacity(t) {
  return parseInt(String(t.size).split('–')[1], 10) || 8;
}

// Fixed "today" the prototype is dated from — Thursday 13 Aug — so the day
// strip and "Thursday, 13 Aug" header stay in sync everywhere.
export function dayList() {
  const dows = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
  const feet = ['Today', 'Tomorrow', '', '', '', '', ''];
  return dows.map((dow, i) => ({ dow, num: 13 + i, foot: feet[i] || '' }));
}

export function applyFilters(list, region, filter) {
  let out = region === 'All' ? list : list.filter((x) => x.region === region);
  if (filter === 'Under €35') out = out.filter((x) => x.price < 35);
  if (filter === 'Free today') out = out.filter((x) => x.slots.some((sl) => !sl.full));
  if (filter === 'Family cellars') out = out.filter((x) => capacity(x) <= 8);
  if (filter === 'Groups of 8+') out = out.filter((x) => capacity(x) >= 8);
  return out;
}
