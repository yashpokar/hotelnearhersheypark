import { LOBBY_IMG } from './constants';

/* ============================== ROOMS ============================== */
export type Room = {
  slug: string;
  name: string;
  tag: string;
  badge?: string;
  bed: string;
  occupancy: string;
  size: string;
  price: number;
  blurb: string;
  description: string[];
  features: string[];
  hero: string;
  gallery: string[];
};

export const ROOMS: Room[] = [
  {
    slug: 'king-room-with-jacuzzi',
    name: 'King Room with Jacuzzi',
    tag: 'Signature Suite',
    badge: 'Most Booked',
    bed: '1 King Bed',
    occupancy: '2 Guests',
    size: '420 sq ft',
    price: 189,
    blurb:
      'Our most romantic room — a private in-room Jacuzzi tub, plush king bed, and a spacious layout made for special occasions.',
    description: [
      'The crown jewel of the property. The King Room with Jacuzzi pairs a deep, private in-room Jacuzzi tub with a plush king bed and a generous, light-filled layout — the kind of room you book for an anniversary, a honeymoon, or simply because you deserve it.',
      'Fully renovated in 2024, every detail has been considered: premium bedding, soft ambient lighting, and a quiet calm just minutes from the energy of Hersheypark. It is, quite simply, the best reason to book direct.',
    ],
    features: [
      'Private in-room Jacuzzi tub',
      'Plush king bed',
      'Premium bedding',
      'Romance package available',
      'Smart TV',
      'Mini fridge & microwave',
      'In-room safe',
      'Spacious seating area',
    ],
    hero: '/images/img8.jpg',
    gallery: ['/images/img8.jpg', '/images/img6.jpg', LOBBY_IMG],
  },
  {
    slug: 'double-queen-room',
    name: 'Double Queen Room',
    tag: 'Family Favorite',
    bed: '2 Queen Beds',
    occupancy: '4 Guests',
    size: '340 sq ft',
    price: 149,
    blurb:
      'Spacious and family-ready with two queen beds and a comfortable seating area — every amenity included.',
    description: [
      'Built for families and friends travelling together, the Double Queen Room offers two comfortable queen beds and a relaxed seating area with room to spread out after a full day at the park.',
      'Like every room with us, it comes complete with free hot breakfast, free WiFi, and free parking — no asterisks, no surprises at checkout.',
    ],
    features: [
      'Two queen beds',
      'Comfortable seating area',
      'Flat-screen TV',
      'Mini fridge & microwave',
      'In-room safe',
      'Free high-speed WiFi',
    ],
    hero: '/images/img7.jpg',
    gallery: ['/images/img7.jpg', '/images/img5.jpg', '/images/img3.jpg'],
  },
  {
    slug: 'king-guest-room',
    name: 'King Guest Room',
    tag: 'Standard',
    bed: '1 King Bed',
    occupancy: '2 Guests',
    size: '300 sq ft',
    price: 129,
    blurb:
      'Premium bedding, a plush king bed, and everything you need — thoughtfully arranged for a restful stay.',
    description: [
      'A refined, restful base for your Hershey-Harrisburg trip. The King Guest Room features a plush king bed dressed in premium bedding, a clean modern aesthetic, and all the essentials arranged just where you want them.',
      'Ideal for couples and business travellers who want comfort, quiet, and an unbeatable location for less.',
    ],
    features: [
      'Plush king bed',
      'Premium bedding',
      'Flat-screen TV',
      'Mini fridge & microwave',
      'In-room safe',
      'Work-friendly desk',
    ],
    hero: '/images/img6.jpg',
    gallery: ['/images/img6.jpg', '/images/img2.jpg', LOBBY_IMG],
  },
  {
    slug: 'king-room-suite',
    name: 'King Room Suite',
    tag: 'Suite',
    bed: '1 King Bed + Pull-out Sofa',
    occupancy: '3 Guests',
    size: '310 sq ft',
    price: 135,
    blurb:
      'An open, airy suite layout with a king bed and a pull-out sofa — comfortable, flexible space with warm modern finishes.',
    description: [
      'The King Room Suite opens up the floor plan for a breezier feel — a king bed paired with a comfortable pull-out sofa, and warm, modern finishes throughout.',
      'A favourite of longer-staying guests and small families who appreciate the extra room to settle in.',
    ],
    features: [
      'King bed',
      'Pull-out sofa',
      'Smart TV',
      'Coffee maker',
      'Mini fridge',
      'Free high-speed WiFi',
    ],
    hero: '/images/img2.jpg',
    gallery: ['/images/img2.jpg', '/images/img6.jpg', '/images/img4.jpg'],
  },
  {
    slug: 'queen-mobility-accessible',
    name: 'One Queen Bed — Mobility Accessible',
    tag: 'Accessible',
    bed: '1 Queen Bed',
    occupancy: '2 Guests',
    size: '300 sq ft',
    price: 129,
    blurb:
      'A thoughtfully designed mobility-accessible room with one queen bed, wider doorways, and an accessible bathroom for a comfortable, barrier-free stay.',
    description: [
      'Designed for guests with mobility needs, this room features one queen bed, wider doorways, and generous clearance throughout for easy movement.',
      'The accessible bathroom is fitted with grab bars and a roll-in shower, with lowered fixtures and a focus on a comfortable, barrier-free stay. Service animals are always welcome at no charge.',
    ],
    features: [
      'One queen bed',
      'Mobility accessible',
      'Roll-in shower',
      'Grab bars',
      'Accessible bathroom',
      'Free high-speed WiFi',
    ],
    // TODO: replace with official Choice Hotels accessible-room photos (API is bot-blocked)
    hero: '/images/img7.jpg',
    gallery: ['/images/img7.jpg', '/images/img5.jpg', LOBBY_IMG],
  },
];

export const getRoom = (slug: string) => ROOMS.find((r) => r.slug === slug);

/* ============================== AMENITIES ============================== */
export type Amenity = {
  icon: string;
  title: string;
  body: string;
  note: string;
};

export const AMENITIES: Amenity[] = [
  {
    icon: 'breakfast',
    title: 'Free Hot Breakfast',
    body:
      'A full hot buffet every morning — fresh waffles, eggs, sausage, fruit, pastries, and 100% Arabica coffee. Always complimentary, for every guest.',
    note: 'Mon–Fri 6:30–9:30 AM · Sat–Sun 7:00–10:00 AM',
  },
  {
    icon: 'pool',
    title: 'Indoor Heated Pool',
    body:
      'Climate-controlled swimming year-round in our indoor heated pool — perfect for families, relaxation, or a cool-down after a day at the park.',
    note: 'Open daily · year-round',
  },
  {
    icon: 'fitness',
    title: 'Fitness Center',
    body:
      'A well-equipped on-site gym with cardio and strength equipment, so your routine never has to skip a beat while you travel.',
    note: 'Open 24 hours',
  },
  {
    icon: 'wifi',
    title: 'High-Speed WiFi',
    body:
      'Complimentary high-speed internet throughout the entire property — stream, work, and video-call seamlessly, with no passwords to chase down.',
    note: 'Property-wide · complimentary',
  },
  {
    icon: 'pet',
    title: 'Pet Friendly',
    body:
      'Your four-legged companions are welcome here, with a simple nightly pet fee. Service animals are always accommodated at no charge.',
    note: 'Nightly pet fee applies',
  },
  {
    icon: 'parking',
    title: 'Free Parking',
    body:
      'Ample complimentary self-parking right on site, with easy highway access via I-81 Exit 77. No valet fees, no garage hassles, ever.',
    note: 'On-site · complimentary',
  },
];

/* ============================== GALLERY ============================== */
export type Shot = { src: string; cap: string };

export const GALLERY: Shot[] = [
  { src: LOBBY_IMG, cap: 'Lobby & Reception' },
  { src: '/images/img3.jpg', cap: 'Indoor Pool' },
  { src: '/images/img8.jpg', cap: 'Jacuzzi Suite' },
  { src: '/images/img6.jpg', cap: 'King Guest Room' },
  { src: '/images/img4.jpg', cap: 'Heated Pool' },
  { src: '/images/img7.jpg', cap: 'Double Queen Room' },
  { src: '/images/img2.jpg', cap: 'King Studio' },
  { src: '/images/img5.jpg', cap: 'Double Queen Deluxe' },
];

/* ============================== ATTRACTIONS ============================== */
export type Attraction = {
  slug: string;
  name: string;
  type: string;
  area: 'Hershey' | 'Harrisburg';
  distance: string;
  blurb: string;
  description: string[];
  highlights: string[];
  goodToKnow: { label: string; value: string }[];
  tip: string;
  website: string;
};

export const ATTRACTIONS: Attraction[] = [
  {
    slug: 'hersheypark',
    name: 'Hersheypark',
    type: 'Theme & Water Park',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      "The sweetest place on Earth — 70+ rides, 15+ roller coasters, and The Boardwalk water park, all minutes from your room.",
    description: [
      'Hersheypark is the flagship attraction of the region — a sprawling amusement park with more than 70 rides, over a dozen world-class roller coasters, live entertainment, and a full water park. It draws families and thrill-seekers from across the Northeast.',
      'From gentle kiddie rides in a dedicated children’s area to record-breaking hypercoasters, the park spans every age and adrenaline level. Hershey’s Chocolatetown serves as the grand entrance, with dining, shops, and the towering Candymonium coaster.',
    ],
    highlights: [
      'Candymonium — the park’s tallest & fastest hypercoaster',
      'Skyrush — a high-speed coaster along Spring Creek',
      'Wildcat’s Revenge — a hybrid coaster (newer addition)',
      'Storm Runner — a 0–72 mph launch coaster',
      'The Boardwalk — a full water park (summer season)',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Amusement & water park' },
      { label: 'Distance', value: '~10–15 min via US-322 E' },
      { label: 'Season', value: 'Spring through Christmas (Candylane)' },
      { label: 'Admission', value: 'Single-day tickets; cheaper online — check site' },
    ],
    tip: 'Buy tickets online in advance and arrive at opening to ride the headliner coasters before the lines build. Our 15-minute proximity makes a midday break back at the pool easy.',
    website: 'https://www.hersheypark.com',
  },
  {
    slug: 'hersheys-chocolate-world',
    name: "Hershey's Chocolate World",
    type: 'Attraction & Experience',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      'A free chocolate-tour ride, make-your-own candy bars, tastings, and the world’s largest Hershey’s store.',
    description: [
      "Hershey's Chocolate World is the official brand attraction next to Hersheypark, centered on a free chocolate-themed tour ride plus hands-on experiences and an enormous candy store. It's a fun, weather-independent stop for all ages.",
      'Beyond the free ride, you can design your own custom candy bar, sample chocolate in a guided tasting, catch a 4D show, and pick up oversized Hershey, Reese’s, and Kisses keepsakes you won’t find anywhere else.',
    ],
    highlights: [
      'Hershey’s Great American Chocolate Tour — free ride',
      'Create Your Own Candy Bar (reservation recommended)',
      'Hershey’s Chocolate Tasting experience',
      '4D show & trolley tour offerings',
      'The world’s largest Hershey’s retail store',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Brand attraction & retail' },
      { label: 'Distance', value: '~10–15 min (adjacent to the park)' },
      { label: 'Hours', value: 'Open year-round, most days' },
      { label: 'Admission', value: 'Free entry; some experiences ticketed' },
    ],
    tip: 'Reserve Create Your Own Candy Bar slots ahead — they fill up. It’s also a perfect free rainy-day or arrival-evening activity.',
    website: 'https://www.hersheys.com/chocolateworld',
  },
  {
    slug: 'giant-center',
    name: 'Giant Center',
    type: 'Arena · Sports & Concerts',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      'Home of the Hershey Bears (AHL hockey) and a year-round stage for major concerts and family shows.',
    description: [
      'The Giant Center is Hershey’s modern ~10,500-seat indoor arena, home to the Hershey Bears of the American Hockey League and host to touring concerts, comedy, and family productions.',
      'A Bears game is one of the most affordable, high-energy family nights in the area — and it’s just up the road from the hotel.',
    ],
    highlights: [
      'Hershey Bears AHL hockey (Oct–April)',
      'National touring concerts & comedy',
      'Family shows and ice spectaculars',
      'Modern concourse and seating',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Indoor arena' },
      { label: 'Distance', value: '~10–15 min' },
      { label: 'Season', value: 'Event-driven; hockey fall–spring' },
      { label: 'Admission', value: 'Varies by event' },
    ],
    tip: 'Check the Bears schedule when you book — catching a home game is a memorable, budget-friendly evening close to the hotel.',
    website: 'https://www.giantcenter.com',
  },
  {
    slug: 'zooamerica',
    name: 'ZooAmerica',
    type: 'Wildlife Park',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      'An 11-acre walk-through park of North American wildlife, open year-round and connected to Hersheypark.',
    description: [
      'ZooAmerica North American Wildlife Park is an 11-acre, walk-through zoo focused on the animals and habitats of North America, linked to Hersheypark by a bridge. It’s a relaxed, educational outing that’s open year-round.',
      'Trails are organized by region and climate, with everything from black bears and bison to bald eagles, alligators, and reptiles — a gentler pace that’s ideal with younger children.',
    ],
    highlights: [
      'North American species across five regions',
      'Black bears, bison, bald eagles & alligators',
      'Walk-through outdoor trails',
      'Keeper talks & programming (seasonal)',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Walk-through zoo' },
      { label: 'Distance', value: '~10–15 min' },
      { label: 'Hours', value: 'Open year-round' },
      { label: 'Admission', value: 'Modest; included with Hersheypark on park days' },
    ],
    tip: 'A great lower-stamina half-day for families with toddlers — and it’s included free if you already hold a Hersheypark ticket.',
    website: 'https://www.zooamerica.com',
  },
  {
    slug: 'hershey-gardens',
    name: 'Hershey Gardens',
    type: 'Botanical Garden',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      'A 23-acre hilltop garden with a live indoor Butterfly Atrium, historic roses, and a children’s garden.',
    description: [
      'Hershey Gardens is a 23-acre botanical garden near The Hotel Hershey, celebrated for its rose collection, themed display gardens, and an indoor Butterfly Atrium alive with hundreds of free-flying butterflies.',
      'It’s a scenic, calming counterpoint to the theme park — beautiful in spring tulip season and a welcome indoor escape on hot or rainy days.',
    ],
    highlights: [
      'Indoor Butterfly Atrium (year-round)',
      'Historic Rose Garden',
      'Interactive Children’s Garden',
      'Seasonal tulip & flower displays',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Botanical garden' },
      { label: 'Distance', value: '~10–15 min' },
      { label: 'Hours', value: 'Open year-round (daytime)' },
      { label: 'Admission', value: 'Modest per-person ticket — check site' },
    ],
    tip: 'The indoor Butterfly Atrium makes this a reliable rainy-day or hot-afternoon option, and it’s far calmer than the park for a morning stroll.',
    website: 'https://www.hersheygardens.org',
  },
  {
    slug: 'the-hershey-story',
    name: 'The Hershey Story Museum',
    type: 'Museum',
    area: 'Hershey',
    distance: '~10–15 min',
    blurb:
      'The museum of Milton S. Hershey on Chocolate Avenue — history, a hands-on Chocolate Lab, and a tasting café.',
    description: [
      'The Hershey Story, on Chocolate Avenue in downtown Hershey, tells the remarkable story of Milton S. Hershey — from failed early ventures to building a chocolate empire and an entire town with a school for children in need.',
      'It blends engaging historical galleries with genuinely fun, hands-on experiences, making it a hit with both adults and kids.',
    ],
    highlights: [
      'Museum Experience galleries on Milton Hershey',
      'Chocolate Lab — hands-on chocolate classes',
      'Countries Café — warm drinking-chocolate tastings',
      'Exhibits on the town & Milton Hershey School',
    ],
    goodToKnow: [
      { label: 'Type', value: 'History museum' },
      { label: 'Distance', value: '~10–15 min' },
      { label: 'Hours', value: 'Open year-round, most days' },
      { label: 'Admission', value: 'Modest; Lab & café extra — check site' },
    ],
    tip: 'Book a Chocolate Lab class slot in advance — it’s the kids’ favorite and tends to sell out. Pair it with a walk down Chocolate Avenue.',
    website: 'https://www.hersheystory.org',
  },
  {
    slug: 'hollywood-casino',
    name: 'Hollywood Casino',
    type: 'Casino & Racing',
    area: 'Harrisburg',
    distance: '~15–20 min',
    blurb:
      'Slots, table games, a sportsbook, and live thoroughbred racing at Penn National Race Course in Grantville.',
    description: [
      'Hollywood Casino at Penn National Race Course, just up I-81 in Grantville, pairs a full-scale casino floor with live thoroughbred horse racing — a classic night out for adults visiting the area.',
      'Expect hundreds of slot machines, table games, a sportsbook, and several dining and bar options under one roof.',
    ],
    highlights: [
      'Hundreds of slot machines',
      'Table games & poker',
      'Sportsbook',
      'Live & simulcast thoroughbred racing',
      'On-site dining & bars',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Casino & racetrack' },
      { label: 'Distance', value: '~15–20 min via I-81' },
      { label: 'Hours', value: 'Casino open daily; racing seasonal' },
      { label: 'Admission', value: 'Free entry; must be 21+' },
    ],
    tip: 'A great grown-ups’ evening while the I-81 location keeps you an easy drive from the hotel. Guests must be 21+ for the casino floor.',
    website: 'https://www.hollywoodpnrc.com',
  },
  {
    slug: 'national-civil-war-museum',
    name: 'National Civil War Museum',
    type: 'History Museum',
    area: 'Harrisburg',
    distance: '~10–15 min',
    blurb:
      'A balanced, two-sided telling of the American Civil War, set on a hilltop in Harrisburg’s Reservoir Park.',
    description: [
      'Perched in Reservoir Park overlooking Harrisburg, the National Civil War Museum is one of the few institutions to tell the story of the war evenhandedly from both Union and Confederate perspectives.',
      'Its two floors of artifacts, letters, photographs, and immersive exhibits make it a moving, substantive stop — and a natural pairing with a day trip to nearby Gettysburg.',
    ],
    highlights: [
      'Balanced Union & Confederate exhibits',
      'Extensive artifact & document collection',
      'Immersive period room recreations',
      'Hilltop views over Harrisburg',
    ],
    goodToKnow: [
      { label: 'Type', value: 'History museum' },
      { label: 'Distance', value: '~10–15 min' },
      { label: 'Hours', value: 'Open most days (daytime)' },
      { label: 'Admission', value: 'Approx. mid-teens per adult — check site' },
    ],
    tip: 'Combine it with a Gettysburg day trip (~1 hr) for a complete Civil War weekend; allow about two hours inside.',
    website: 'https://www.nationalcivilwarmuseum.org',
  },
  {
    slug: 'aaca-museum',
    name: 'AACA Museum',
    type: 'Automotive Museum',
    area: 'Harrisburg',
    distance: '~12–15 min',
    blurb:
      'A dazzling collection of antique automobiles, buses, and motorcycles — including the famous Tucker cars.',
    description: [
      'The Antique Automobile Club of America (AACA) Museum in Hershey showcases beautifully restored cars, buses, and motorcycles across rotating and permanent exhibits, including one of the world’s notable Tucker automobile collections.',
      'It’s a polished, family-friendly museum that car lovers adore — and the region also hosts the legendary AACA Fall Meet, one of the largest antique car shows in the world.',
    ],
    highlights: [
      'Tucker automobile collection',
      'Vintage cars, buses & motorcycles',
      'Rotating special exhibits',
      'Tucker, the Museum on the Move bus gallery',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Automotive museum' },
      { label: 'Distance', value: '~12–15 min' },
      { label: 'Hours', value: 'Open daily (daytime)' },
      { label: 'Admission', value: 'Modest per-person ticket — check site' },
    ],
    tip: 'If you visit in early October, the nearby AACA Fall Meet is a bucket-list event for antique-car enthusiasts.',
    website: 'https://www.aacamuseum.org',
  },
  {
    slug: 'pa-state-capitol',
    name: 'PA State Capitol',
    type: 'Landmark · Free Tours',
    area: 'Harrisburg',
    distance: '~12–15 min',
    blurb:
      'A stunning Beaux-Arts capitol with a dome inspired by St. Peter’s in Rome — and free guided tours.',
    description: [
      'Pennsylvania’s State Capitol is widely considered one of the most beautiful in the nation — a 1906 Beaux-Arts masterpiece whose 272-foot dome was inspired by St. Peter’s Basilica in Rome.',
      'Inside, you’ll find a grand marble staircase modeled on the Paris Opera House, murals, tile floors, and stained glass. Free guided tours run regularly throughout the day.',
    ],
    highlights: [
      'Dome inspired by St. Peter’s Basilica',
      'Grand “Paris Opera House” staircase',
      'Murals, tile mosaics & stained glass',
      'Free guided tours',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Government landmark' },
      { label: 'Distance', value: '~12–15 min' },
      { label: 'Hours', value: 'Weekdays; weekend tours by schedule' },
      { label: 'Admission', value: 'Free, including guided tours' },
    ],
    tip: 'It’s free and genuinely jaw-dropping — pair it with a riverfront walk and lunch in downtown Harrisburg.',
    website: 'https://www.pacapitol.com',
  },
  {
    slug: 'city-island',
    name: 'City Island',
    type: 'Riverfront Recreation',
    area: 'Harrisburg',
    distance: '~12–15 min',
    blurb:
      'A recreation island in the Susquehanna with minor-league baseball, a beach, mini-golf, and a riverboat.',
    description: [
      'City Island sits in the middle of the Susquehanna River, connected to downtown Harrisburg, packed with family recreation: minor-league baseball, a sandy beach, batting cages, mini-golf, a carousel, and a paddle-wheel riverboat.',
      'It’s an easy, low-cost afternoon and a scenic spot to watch the sunset over the river.',
    ],
    highlights: [
      'Harrisburg Senators baseball at FNB Field',
      'Riverside beach & mini-golf',
      'Pride of the Susquehanna riverboat',
      'Carousel & arcade for kids',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Recreation island' },
      { label: 'Distance', value: '~12–15 min' },
      { label: 'Season', value: 'Best spring–fall; baseball Apr–Sep' },
      { label: 'Admission', value: 'Free to visit; activities priced individually' },
    ],
    tip: 'Catch a Senators game on a summer evening — affordable tickets, fireworks nights, and great river views.',
    website: 'https://www.milb.com/harrisburg',
  },
  {
    slug: 'whitaker-center',
    name: 'Whitaker Center',
    type: 'Science & Arts Center',
    area: 'Harrisburg',
    distance: '~12–15 min',
    blurb:
      'Hands-on science exhibits, a giant-screen theater, and live performances under one downtown roof.',
    description: [
      'The Whitaker Center for Science and the Arts in downtown Harrisburg combines an interactive science center, a giant-screen immersive theater, and a performing-arts theater hosting touring productions.',
      'It’s a brilliant rainy-day destination for families and a cultural night out for adults — all in one building.',
    ],
    highlights: [
      'Harsco Science Center — hands-on exhibits',
      'Giant-screen immersive theater',
      'Sunoco Performance Theater shows',
      'Rotating educational programming',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Science & arts center' },
      { label: 'Distance', value: '~12–15 min' },
      { label: 'Hours', value: 'Open most days; shows by schedule' },
      { label: 'Admission', value: 'Science center ticketed; shows priced separately' },
    ],
    tip: 'A perfect plan-B for a rainy theme-park day — check the theater schedule for a film or live show in the evening.',
    website: 'https://www.whitakercenter.org',
  },
  {
    slug: 'fort-hunter',
    name: 'Fort Hunter Mansion & Park',
    type: 'Historic Site & Park',
    area: 'Harrisburg',
    distance: '~10 min',
    blurb:
      'A riverside historic mansion and park along the Susquehanna — trails, gardens, and seasonal events.',
    description: [
      'Fort Hunter Mansion and Park preserves a historic estate on the banks of the Susquehanna River just north of the hotel, with a restored mansion, outbuildings, gardens, and walking trails.',
      'It’s a peaceful, free park for a riverside stroll, and it hosts popular seasonal events — most famously a large fall and holiday celebration.',
    ],
    highlights: [
      'Historic riverside mansion & grounds',
      'Walking trails along the Susquehanna',
      'Gardens & restored outbuildings',
      'Seasonal festivals (fall & holidays)',
    ],
    goodToKnow: [
      { label: 'Type', value: 'Historic site & park' },
      { label: 'Distance', value: '~10 min' },
      { label: 'Hours', value: 'Park daily; mansion tours seasonal' },
      { label: 'Admission', value: 'Park free; mansion tour ticketed' },
    ],
    tip: 'One of the closest attractions to the hotel — ideal for an easy morning walk along the river before a bigger day out.',
    website: 'https://www.forthunter.org',
  },
];

export const getAttraction = (slug: string) => ATTRACTIONS.find((a) => a.slug === slug);

/* ============================== AREA GUIDE ============================== */
export const DRIVE_TIMES: { city: string; time: string }[] = [
  { city: 'Hersheypark', time: '~10–15 min' },
  { city: 'Harrisburg Airport (MDT)', time: '~20 min' },
  { city: 'Baltimore, MD', time: '~1 hr 30 min' },
  { city: 'Philadelphia, PA', time: '~2 hr' },
  { city: 'Washington, DC', time: '~2 hr 15 min' },
  { city: 'New York City', time: '~3 hr' },
  { city: 'Pittsburgh, PA', time: '~3 hr 30 min' },
];

export const SEASONS: { name: string; when: string; desc: string }[] = [
  {
    name: 'Springtime in the Park',
    when: 'approx. late March – May',
    desc: 'A shorter spring opening with many rides running and far smaller crowds — excellent value before summer.',
  },
  {
    name: 'Summer Season',
    when: 'approx. late May – early September',
    desc: 'Full park operation: every coaster, The Boardwalk water park, and the longest daily hours. Peak crowds and heat.',
  },
  {
    name: 'Hersheypark Halloween',
    when: 'approx. mid-September – late October',
    desc: 'Family-friendly fall fun by day, with separate after-dark haunted attractions for older guests.',
  },
  {
    name: 'Christmas Candylane',
    when: 'approx. mid-November – early January',
    desc: 'Millions of twinkling lights, holiday rides, and visits with Santa’s live reindeer.',
  },
];

export const DINING: { name: string; area: string; cuisine: string; desc: string }[] = [
  { name: 'Fenicci’s of Hershey', area: 'Hershey', cuisine: 'Italian', desc: 'A beloved local institution famous for its inverted-crust pizza and hearty Italian classics.' },
  { name: 'Tröegs Independent Brewing', area: 'Hershey', cuisine: 'Brewery & Snacks', desc: 'A lively craft brewery with a snack bar and self-guided tour — casual and fun.' },
  { name: 'The Hershey Pantry', area: 'Hershey', cuisine: 'American Comfort', desc: 'Cozy, beloved spot known for big breakfasts and comfort food (expect a wait).' },
  { name: 'Devon Seafood + Steak', area: 'Hershey', cuisine: 'Seafood & Steak', desc: 'Polished seafood and steaks near the park — a solid date-night choice.' },
  { name: 'The Millworks', area: 'Harrisburg', cuisine: 'Farm-to-Table & Brewery', desc: 'Restaurant, brewery, and artisan gallery in a restored mill, with a rooftop biergarten.' },
  { name: 'Houlihan’s', area: 'Hershey', cuisine: 'Casual American', desc: 'Family-friendly bar-and-grill convenient to the attractions.' },
];

export const DAY_TRIPS: { name: string; time: string; desc: string }[] = [
  { name: 'Lancaster & Amish Country', time: '~45 min', desc: 'Pennsylvania Dutch farmland, markets, buggy rides, and family-style restaurants.' },
  { name: 'Gettysburg', time: '~1 hr', desc: 'The famous Civil War battlefield, museum, and visitor center.' },
  { name: 'York', time: '~45 min', desc: 'Factory tours (including Harley-Davidson) and a historic downtown.' },
  { name: 'Lititz', time: '~50 min', desc: 'A charming small town with Wilbur Chocolate and the Julius Sturgis Pretzel Bakery.' },
];

export const FAMILY_TIPS: string[] = [
  'Buy Hersheypark tickets online in advance — it’s typically cheaper than the gate and you’ll skip ticket lines.',
  'Arrive at park opening or go later in the day to beat the midday heat and the longest lines.',
  'Pack swimsuits and towels in summer for The Boardwalk water park; lockers are available on-site.',
  'Use the hotel off I-81 Exit 77 as your home base — minutes from the park, with quieter evenings and easier parking.',
  'Plan a rest day: alternate a big park day with a calmer outing like the free Chocolate World ride or ZooAmerica.',
];
