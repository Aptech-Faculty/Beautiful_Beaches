/**
 * BeautyOfBeaches — Geographical Zones & Curated Beach Destinations Dataset
 * All entries use geographically accurate facts, climate seasons, and verified photography.
 */

export const MEDIA_ASSETS = {
  heroLagoon:
    'https://commons.wikimedia.org/wiki/Special:FilePath/Bora-Bora_Lagoon_-_French_Polynesia.jpg?width=1400',
  inspirationCoast:
    'https://commons.wikimedia.org/wiki/Special:FilePath/481-Maldives.jpg?width=1200',
  fallback: 'assets/images/fallback-coast.svg'
};

export const ZONES = {
  north: {
    id: 'north',
    name: 'North Zone',
    shortLabel: 'North',
    subtitle: 'Nordic Basalt Shores, Hebridean Sands & Northern Mediterranean Coves',
    coverImage:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Praia_da_Marinha-Algarve-Portugal.jpg?width=1200',
    coverAlt: 'Dramatic northern coastal limestone cliffs meeting deep sapphire Atlantic waters',
    introduction:
      'Spanning the rugged latitudes of the North Atlantic and the sunlit northern rim of the Mediterranean, the North Zone pairs volcanic black-sand amphitheaters and tidal Scottish shell-sand flats with secluded Ionian limestone coves.',
    climateNote: 'Peak coastal clarity from May through September; dramatic winter swells in the North Atlantic.'
  },
  south: {
    id: 'south',
    name: 'South Zone',
    shortLabel: 'South',
    subtitle: 'Indian Ocean Granite Lagoons, Brazilian Marine Sanctuaries & Coral Silica Shores',
    coverImage:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Anse_Lazio_beach_Praslin_Seychelles.jpg?width=1200',
    coverAlt: 'Turquoise Southern Hemisphere coral bay with sculpted coastal granite and palm shoreline',
    introduction:
      'Across the Southern Hemisphere, ancient granite archipelagos, protected Atlantic island bays, and Great Barrier Reef silica islands offer extraordinary marine biodiversity and untouched coastal geology.',
    climateNote: 'Ideal dry-season conditions vary by hemisphere—typically April to November for equatorial reefs and August to November in Fernando de Noronha.'
  },
  east: {
    id: 'east',
    name: 'East Zone',
    shortLabel: 'East',
    subtitle: 'Andaman Limestone Karsts, Visayan Coral Strips & Ryukyu Reef Lagoons',
    coverImage:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Railay,_Krabi,_Thailand.jpg?width=1200',
    coverAlt: 'Emerald limestone karst cliffs rising from calm Andaman Sea waters with white sand shoreline',
    introduction:
      'From southern Thailand’s cathedral-like limestone lagoons to the coral-sand stretches of the Philippines and Okinawa’s Miyako-blue reef waters, the East Zone celebrates warm tropical seas and vibrant island heritage.',
    climateNote: 'Calmest seas occur outside monsoon transitions—typically November to April in Southeast Asia and April to October in Okinawa.'
  },
  west: {
    id: 'west',
    name: 'West Zone',
    shortLabel: 'West',
    subtitle: 'Turks & Caicos Barrier Reefs, Big Sur Sea Stacks & South Pacific Atolls',
    coverImage:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Central_Californian_Coastline,_Big_Sur_-_May_2013.jpg?width=1200',
    coverAlt: 'Sweeping Big Sur Pacific coastline with turquoise swells and dramatic coastal headlands',
    introduction:
      'Stretching from Caribbean barrier-reef expanses to California’s wild Big Sur cliffs and French Polynesia’s volcanic lagoons, the West Zone blends serene reef-sheltered beaches with dramatic oceanic horizons.',
    climateNote: 'Year-round sunshine in the Caribbean and South Pacific; crisp coastal visibility along the California coast in autumn.'
  }
};

export const BEACHES = [
  // ================= NORTH ZONE =================
  {
    id: 'reynisfjara',
    name: 'Reynisfjara Black Sand Beach',
    country: 'Iceland',
    region: 'Vik i Myrdal, South Coast',
    zone: 'north',
    category: 'Adventure',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Reynisfjara_and_Reynisdrangar,_Iceland.jpg?width=1100',
    imageAlt: 'Reynisfjara volcanic black sand beach and Reynisdrangar sea stacks in Vik, Iceland',
    bestTime: 'June – August (Midnight Sun) & October – March (Aurora skies)',
    summary:
      'A dramatic volcanic shoreline of jet-black basalt pebbles, towering geometric sea cliffs, and offshore sea stacks sculpted by the North Atlantic.',
    introduction:
      'Set along Iceland’s southern coast near the village of Vik, Reynisfjara is one of the North Atlantic’s most arresting geological spectacles. Formed over centuries as molten basalt lava met freezing ocean water, its charcoal-black shoreline contrasts vividly against foaming white surf and the brooding Reynisdrangar sea stacks.',
    locationDetails:
      'Located roughly 180 kilometers southeast of Reykjavik along Route 1 (the Ring Road), framed by the Gardar basalt cliff wall and the Dyrholaey promontory to the west.',
    naturalBeauty:
      'Stepped hexagonal basalt columns rise like cathedral organ pipes along the eastern headland, while sea-carved caves and Atlantic puffin colonies (in summer) animate the cliff ledges.',
    activities: ['Coastal Photography', 'Basalt Cave Exploration', 'Puffin Spotting (Summer)', 'Dyrholaey Ridge Walk'],
    nearbyAttractions: ['Dyrholaey Sea Arch', 'Vik i Myrdal Church', 'Skogafoss Waterfall', 'Myrdalsjokull Glacier'],
    travelTips: [
      'Never turn your back on the ocean—sneaker waves at Reynisfjara surge unexpectedly far up the shore.',
      'Wear windproof, waterproof layers even in July; coastal gusts regularly exceed 40 km/h.',
      'Arrive before 9:00 AM for quiet cliffside photography before tour coaches arrive.'
    ],
    recommendations:
      'Pair your morning visit with an ascent to the Dyrholaey upper lighthouse overlook for sweeping views over the entire black-sand coastline.',
    featured: true,
    popular: true,
    coordinates: '63.404° N, 19.045° W'
  },
  {
    id: 'navagio-cove',
    name: 'Navagio (Shipwreck) Cove',
    country: 'Greece',
    region: 'Zakynthos, Ionian Islands',
    zone: 'north',
    category: 'Coastal',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Navagio_beach_Zakynthos.jpg?width=1100',
    imageAlt: 'Navagio Cove white limestone cliffs encircling glowing turquoise Ionian sea water in Zakynthos, Greece',
    bestTime: 'May – June & September – October',
    summary:
      'A sheer limestone amphitheater cradling luminous chalk-blue Ionian waters and gleaming white pebble shores on Zakynthos’s northwest coast.',
    introduction:
      'Carved into the rugged northwest flank of Zakynthos, Navagio Cove owes its electric milky-turquoise hue to suspended limestone minerals swirling beneath the Ionian sun. Sheer 200-meter cliffs shield the cove from inland roads, preserving its isolated coastal grandeur.',
    locationDetails:
      'Situated on the northwestern coast of Zakynthos Island in the Ionian Sea, roughly 35 kilometers northwest of Zakynthos Town.',
    naturalBeauty:
      'Vertical ivory-gold karst walls reflect sunlight directly onto the sea floor, creating shifting bands of cobalt, aquamarine, and pale chalk-blue water.',
    activities: ['Clifftop Panorama Viewing', 'Ionian Boat Excursion', 'Blue Caves Snorkeling', 'Coastal Cruising'],
    nearbyAttractions: ['Blue Caves of Skinari', 'Anafonitria Monastery', 'Porto Vromi', 'Kampi Sunset Cliffs'],
    travelTips: [
      'Check local maritime advisories before booking boat excursions, as cliff-preservation rules periodically restrict shore landings.',
      'Visit the upper cliff viewpoint above Anafonitria around midday when sunlight illuminates the entire cove floor.',
      'Bring water shoes for boat stops at neighboring pebble coves.'
    ],
    recommendations:
      'Charter an early morning small boat from Porto Vromi to explore the surrounding Blue Caves while the sea is glass-calm.',
    featured: true,
    popular: false,
    coordinates: '37.859° N, 20.625° E'
  },
  {
    id: 'luskentyre-sands',
    name: 'Luskentyre Sands',
    country: 'United Kingdom (Scotland)',
    region: 'Isle of Harris, Outer Hebrides',
    zone: 'north',
    category: 'Coastal',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Luskentyre_Beach,_Lewis_and_Harris,_The_Outer_Hebrides,_Scotland_(2).jpg?width=1100',
    imageAlt: 'Luskentyre Sands expansive tidal white shell sandbanks and emerald waters on the Isle of Harris, Scotland',
    bestTime: 'May – September',
    summary:
      'Miles of tidal crushed-shell white sand and vivid emerald shallows backed by wild machair dunes in the Outer Hebrides.',
    introduction:
      'At low tide, Luskentyre unfolds into an almost surreal expanse of wet mirror-like shell sand that catches the shifting Hebridean sky. Framed by the rugged peaks of North Harris across the Sound of Taransay, its translucent emerald waters rival tropical lagoons in color while retaining wild northern serenity.',
    locationDetails:
      'Located on the west coast of South Harris in Scotland’s Outer Hebrides, reached via a winding single-track coastal road off the A859.',
    naturalBeauty:
      'Wind-sculpted marram grass dunes transition into flower-rich coastal machair meadows every June and July, frequented by red deer and coastal seabirds.',
    activities: ['Low-Tide Sandbank Walks', 'Wild Coastal Photography', 'Machair Dune Hiking', 'Cold-Water Dipping'],
    nearbyAttractions: ['Seilebost Beach', 'Isle of Harris Distillery (Tarbert)', 'Northton Saltings', 'Horgabost Coast'],
    travelTips: [
      'Check Hebridean tide tables—high tide covers most of the sand flats, whereas low tide reveals miles of walkable shore.',
      'Pack warm windbreakers even on sunny days; Atlantic breezes keep air temperatures crisp.',
      'Leave gates as you find them along single-track sheep-grazed coastal roads.'
    ],
    recommendations:
      'Walk from Luskentyre toward neighboring Seilebost at outgoing tide for uninterrupted panoramic views of Taransay Island.',
    featured: false,
    popular: false,
    coordinates: '57.878° N, 6.956° W'
  },

  // ================= SOUTH ZONE =================
  {
    id: 'whitehaven-beach',
    name: 'Whitehaven Beach',
    country: 'Australia',
    region: 'Whitsunday Island, Queensland',
    zone: 'south',
    category: 'Island',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hill_Inlet_at_the_end_of_Whitehaven_Beach_in_the_Whitsundays.JPG?width=1100',
    imageAlt: 'Whitehaven Beach dazzling pure white silica sand swirling with turquoise Hill Inlet tides in Australia',
    bestTime: 'May – November (Dry Coral Sea Season)',
    summary:
      'Seven kilometers of 98% pure silica sand that never overheats underfoot, swirling into turquoise tidal ribbons at Hill Inlet.',
    introduction:
      'Stretching along the uninhabited eastern flank of Whitsunday Island within the Great Barrier Reef Marine Park, Whitehaven Beach is celebrated for sand composed of nearly pure silica quartz. Unlike coral sand, it stays remarkably cool even under the Queensland midday sun.',
    locationDetails:
      'Located 32 kilometers off the Queensland coast from Airlie Beach and Hamilton Island inside Whitsunday Islands National Park.',
    naturalBeauty:
      'At the northern end, Hill Inlet’s shifting tides braid the white silica bars with sapphire and aquamarine Coral Sea channels—a living watercolor best viewed from Tongue Point.',
    activities: ['Hill Inlet Lookout Hike', 'Lagoon Snorkeling', 'Sailing Charters', 'Sea Kayaking'],
    nearbyAttractions: ['Tongue Point Lookout', 'Heart Reef (Outer Reef)', 'Hamilton Island', 'Chalkies Beach'],
    travelTips: [
      'Wear a stinger suit if swimming between November and May as a standard Queensland marine precaution.',
      'Bring reef-safe mineral sunscreen and ample drinking water—there are no shops on the island.',
      'Time your boat arrival with mid-to-low tide for the sharpest silica sand swirl patterns at Hill Inlet.'
    ],
    recommendations:
      'Combine a morning walk up to Tongue Point Lookout with an afternoon sail through the sheltered Whitsunday Passage.',
    featured: true,
    popular: true,
    coordinates: '20.282° S, 149.038° E'
  },
  {
    id: 'anse-source-dargent',
    name: "Anse Source d'Argent",
    country: 'Seychelles',
    region: 'La Digue Island',
    zone: 'south',
    category: 'Tropical',
    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Anse_Source_d%27Argent-La_Digue-Seychellen.jpg?width=1100",
    imageAlt: "Anse Source d'Argent sculpted pink granite boulders and clear turquoise lagoon on La Digue, Seychelles",
    bestTime: 'April – May & October – November',
    summary:
      'World-famous pink-grey Precambrian granite boulders framing calm, reef-sheltered Indian Ocean lagoons on car-free La Digue.',
    introduction:
      'Set along the southwestern shore of tranquil La Digue Island, Anse Source d’Argent feels like an open-air sculpture garden shaped by ancient geological forces. Weather-rounded granite monoliths glow warm rose-gold in late afternoon sun beside waist-deep turquoise water.',
    locationDetails:
      'Accessed through L’Union Estate on the southwest coast of La Digue, a 15-minute ferry crossing from Praslin Island.',
    naturalBeauty:
      'An outer coral barrier keeps waves gentle year-round, exposing intricate tide pools and coral gardens shaded by leaning Takamaka and coconut trees.',
    activities: ['Lagoon Snorkeling', 'Glass-Bottom Kayaking', 'Island Cycling', 'Sunset Photography'],
    nearbyAttractions: ["L'Union Estate Vanilla Plantation", 'Grand Anse Beach', 'Veuve Nature Reserve', 'Nid d’Aigle Peak'],
    travelTips: [
      'Visit between 7:30 AM and 9:30 AM or after 4:00 PM for soft golden light and quiet coves.',
      'Bring reef shoes to wade comfortably past small coral fragments at low tide.',
      'Rent a bicycle at La Digue jetty—cars are scarce and cycling is the island’s signature rhythm.'
    ],
    recommendations:
      'Stay until dusk when the granite boulders turn warm amber and fruit bats glide across the palm canopy.',
    featured: false,
    popular: true,
    coordinates: '4.373° S, 55.827° E'
  },
  {
    id: 'baia-do-sancho',
    name: 'Baia do Sancho',
    country: 'Brazil',
    region: 'Fernando de Noronha, Pernambuco',
    zone: 'south',
    category: 'Adventure',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Baia_do_Sancho_Fernando_de_Noronha.JPG?width=1100',
    imageAlt: 'Baia do Sancho crescent golden bay framed by lush Atlantic cliffs in Fernando de Noronha, Brazil',
    bestTime: 'August – November (Calm Diving Season)',
    summary:
      'A protected emerald-water Atlantic bay reached via stone staircases wedged inside volcanic cliff crevices.',
    introduction:
      'Tucked inside the UNESCO-listed Fernando de Noronha Marine National Park, Baia do Sancho rewards travelers who descend narrow iron ladders tucked inside a volcanic rock fissure. Below opens a serene crescent of golden sand and crystalline Atlantic water teeming with spinner dolphins and sea turtles.',
    locationDetails:
      'Situated on the western side of Fernando de Noronha archipelago, 354 kilometers off the northeastern coast of Brazil.',
    naturalBeauty:
      'During the rainy months (February–June), temporary seasonal waterfalls cascade down the surrounding 50-meter vegetated cliffs right onto the sand.',
    activities: ['Cliff Ladder Descent', 'Sea Turtle Snorkeling', 'Dolphin Bay Overlook', 'Marine Park Trails'],
    nearbyAttractions: ['Baia dos Porcos', 'Mirante dos Golfinhos', 'Morro Dois Irmaos', 'Praia do Leao'],
    travelTips: [
      'Register online for both the Fernando de Noronha Environmental Preservation Fee and National Marine Park pass before flying.',
      'Check cliff ladder descent/ascent directional schedule posted at the park trailhead.',
      'Pack snorkeling gear—visibility frequently exceeds 25 meters between August and November.'
    ],
    recommendations:
      'Walk the wooden cliffside boardwalk to Mirante dos Golfinhos at sunrise before descending to Sancho Beach.',
    featured: false,
    popular: false,
    coordinates: '3.854° S, 32.444° W'
  },

  // ================= EAST ZONE =================
  {
    id: 'maya-bay',
    name: 'Maya Bay',
    country: 'Thailand',
    region: 'Koh Phi Phi Leh, Krabi',
    zone: 'east',
    category: 'Tropical',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Maya_Bay,_Koh_Phi_Phi,_Krabi,_Thailand.jpg?width=1100',
    imageAlt: 'Maya Bay dramatic towering limestone cliffs surrounding calm emerald Andaman Sea water in Thailand',
    bestTime: 'November – April (Dry Andaman Season)',
    summary:
      'An iconic limestone-walled Andaman lagoon reborn through marine conservation, famed for jade-clear waters and blacktip reef sharks.',
    introduction:
      'Encircled on three sides by 100-meter sheer karst walls draped in tropical jungle, Maya Bay on uninhabited Koh Phi Phi Leh forms a natural sea sanctuary. Following multi-year ecological restoration, strict boat-anchoring bans at the back of the island have allowed coral gardens and juvenile blacktip reef sharks to flourish once again.',
    locationDetails:
      'Located on Koh Phi Phi Leh in Hat Noppharat Thara–Mu Ko Phi Phi National Park, accessible by boat from Phi Phi Don, Phuket, or Krabi.',
    naturalBeauty:
      'Fine white coral sand curves gently into glassy jade water while towering limestone pinnacles cast dramatic morning reflections across the bay.',
    activities: ['Guided Eco-Walks', 'Pileh Lagoon Boating', 'Reef Shark Watching from Shore', 'Longtail Photography'],
    nearbyAttractions: ['Pileh Lagoon', 'Viking Cave', 'Bamboo Island', 'Phi Phi Viewpoint'],
    travelTips: [
      'Swimming is strictly regulated at Maya Bay to protect recovering coral—observe marine life respectfully from the shoreline.',
      'National park entry closes annually for roughly two months (usually August–September) for monsoon recovery.',
      'Arrive on the first 7:00 AM boat from Phi Phi Don to experience the bay in quiet morning light.'
    ],
    recommendations:
      'Pair your shoreline visit at Maya Bay with a swim stop in nearby Pileh Lagoon where deep-water emerald waters allow swimming.',
    featured: true,
    popular: true,
    coordinates: '7.678° N, 98.766° E'
  },
  {
    id: 'white-beach-boracay',
    name: 'White Beach',
    country: 'Philippines',
    region: 'Boracay Island, Aklan',
    zone: 'east',
    category: 'Sunset',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_White_Sands_Beach_Boracay_Philippines.jpg?width=1100',
    imageAlt: 'White Beach Boracay powdery white shore with calm Sulu Sea waters at golden sunset',
    bestTime: 'December – May (Amihan Dry Season)',
    summary:
      'Four kilometers of flour-fine coral sand where traditional paraw outrigger sails glide across glowing Sulu Sea sunsets.',
    introduction:
      'Divided naturally into Stations 1, 2, and 3, Boracay’s western shoreline combines ultra-fine coral sand—which remains cool and powdery—with calm, bath-warm Sulu Sea shallows. Following island-wide coastal rehabilitation, palm-shaded walkways and clear waters make it one of Southeast Asia’s most beloved evening promenades.',
    locationDetails:
      'Situated on the western coast of Boracay Island in Western Visayas, reached via Caticlan Airport and a 15-minute jetty boat.',
    naturalBeauty:
      'Wide unobstructed western horizons turn sky and calm shallows into molten gold, coral, and violet each evening as paraw sails silhouette offshore.',
    activities: ['Paraw Sunset Sailing', 'Paddleboarding', 'Station 1 Shoreline Strolls', 'Reef Diving'],
    nearbyAttractions: ['Puka Shell Beach', 'Diniwid Cove', 'Mount Luho Viewdeck', 'Ariel’s Point'],
    travelTips: [
      'Book an accredited resort prior to arrival—Boracay port authorities check confirmed accommodation vouchers.',
      'Choose Station 1 for wider, quieter sand flats or Station 3 for laid-back boutique stays.',
      'Schedule a traditional wind-powered paraw sail 45 minutes before sunset for the finest coastal perspective.'
    ],
    recommendations:
      'Take a morning tricycle north to Puka Shell Beach for rugged limestone coves before returning to White Beach for sunset.',
    featured: false,
    popular: false,
    coordinates: '11.961° N, 121.924° E'
  },
  {
    id: 'yonaha-maehama',
    name: 'Yonaha Maehama Beach',
    country: 'Japan',
    region: 'Miyakojima, Okinawa',
    zone: 'east',
    category: 'Island',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Yonahamaehama_Miyakojima_Okinawa_Japan05bs3s4592.jpg?width=1100',
    imageAlt: 'Yonaha Maehama Beach luminous ivory sand and Miyako-blue coral reef waters in Okinawa, Japan',
    bestTime: 'April – October',
    summary:
      'Seven kilometers of luminous white Okinawan sand looking across vivid "Miyako-blue" coral shallows toward Kurima Island.',
    introduction:
      'Extending along the southwest corner of Miyakojima in Okinawa Prefecture, Yonaha Maehama is acclaimed across Japan for the clarity of its gradient blue sea—locally dubbed "Miyako Blue." Without major rivers feeding sediment into the ocean, visibility remains astonishingly clear.',
    locationDetails:
      'Located 15 minutes southwest of Miyako Airport, facing the graceful 1,690-meter Kurima Bridge spanning the azure strait.',
    naturalBeauty:
      'Silky coral sand meets shallow turquoise waters that shift smoothly into deep cobalt blue past the outer reef drop-off.',
    activities: ['Clear-Water Swimming', 'Snorkel Reef Tours', 'Kurima Bridge Cycling', 'Sunset Beach Walks'],
    nearbyAttractions: ['Kurima Island Observation Deck', 'Higashi-Hennazaki Cape', 'Irabu Bridge', 'Sunayama Beach'],
    travelTips: [
      'Peak marine warmth runs from June to October; April and May offer gentle warmth with lighter crowds.',
      'Check typhoon forecasts if traveling in August or September.',
      'Rent a car or e-bike to explore Kurima Island cafes overlooking Maehama across the bridge.'
    ],
    recommendations:
      'Cross Kurima Bridge to Ryugujo Observatory for an elevated view of Yonaha Maehama’s seven-kilometer ivory curve.',
    featured: false,
    popular: false,
    coordinates: '24.739° N, 125.263° E'
  },

  // ================= WEST ZONE =================
  {
    id: 'grace-bay',
    name: 'Grace Bay Beach',
    country: 'Turks and Caicos',
    region: 'Providenciales',
    zone: 'west',
    category: 'Tropical',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Grace_bay,_Turks_and_Caicos_(44250116614).jpg?width=1100',
    imageAlt: 'Grace Bay Beach sweeping white Caribbean sand and calm crystal aquamarine barrier reef waters',
    bestTime: 'December – April (Warm Dry Season)',
    summary:
      'Protected by one of the world’s largest barrier reefs, delivering calm, rock-free aquamarine swimming across twelve pristine miles.',
    introduction:
      'Stretching along the northern shore of Providenciales inside Princess Alexandra National Park, Grace Bay owes its tranquil, swell-free waters to an offshore barrier reef located roughly a mile from shore. Its sand is soft, coral-white, and free of rocks or seaweed.',
    locationDetails:
      'Situated on the northeast coast of Providenciales, approximately 15 minutes from Providenciales International Airport (PLS).',
    naturalBeauty:
      'Seamless transitions from pale celadon shallows to saturated turquoise mirror a cloudless Caribbean sky, punctuated by friendly reef rays and eagle rays near Smith’s Reef.',
    activities: ['Bight & Smith’s Reef Snorkeling', 'Catamaran Reef Sailing', 'Stand-Up Paddleboarding', 'Beachfront Cycling'],
    nearbyAttractions: ['Smith’s Reef', 'Chalk Sound National Park', 'Half Moon Bay', 'Leeward Channel'],
    travelTips: [
      'Snorkel directly from shore at Bight Reef (Coral Gardens) or Smith’s Reef on the western end of the bay.',
      'Pack UV-protective rash guards—the white sand reflects intense Caribbean sunlight.',
      'Take a half-day kayak tour into nearby Chalk Sound to see neon-turquoise limestone cays.'
    ],
    recommendations:
      'Walk the quiet eastern stretch near Leeward Beach in early morning, then spend the afternoon snorkeling Smith’s Reef.',
    featured: true,
    popular: true,
    coordinates: '21.797° N, 72.177° W'
  },
  {
    id: 'pfeiffer-beach',
    name: 'Pfeiffer Beach',
    country: 'United States',
    region: 'Big Sur, California',
    zone: 'west',
    category: 'Sunset',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Pfeiffer_Beach,_Big_Sur,_California,_United_States.jpg?width=1100',
    imageAlt: 'Pfeiffer Beach Big Sur dramatic Keyhole Arch sea stack and Pacific surf in California',
    bestTime: 'September – November & December – January (Light Arch Window)',
    summary:
      'Wild Big Sur shoreline renowned for Keyhole Arch rock formations and rare ribbons of manganese-garnet purple sand.',
    introduction:
      'Hidden down narrow Sycamore Canyon Road off California’s Highway 1, Pfeiffer Beach embodies the raw majesty of Big Sur. Towering offshore sea stacks rise from churning Pacific swells while eroding cliffside manganese garnet tints patches of the shoreline in surreal plum and violet hues.',
    locationDetails:
      'Located just south of Pfeiffer Big Sur State Park off Highway 1, roughly 45 kilometers south of Carmel-by-the-Sea.',
    naturalBeauty:
      'During mid-winter afternoons (late December through January), the low setting sun aligns directly with Keyhole Arch, beaming golden light through the sea-carved tunnel onto crashing surf.',
    activities: ['Keyhole Arch Sunset Viewing', 'Purple Sand Photography', 'Tidepool Observation', 'Big Sur Coastal Drives'],
    nearbyAttractions: ['Bixby Creek Bridge', 'McWay Falls (Julia Pfeiffer Burns)', 'Point Sur Lighthouse', 'Carmel Highlands'],
    travelTips: [
      'Swimming is unsafe due to powerful Pacific rip currents and cold water—enjoy the shore from dry sand.',
      'Check Caltrans Highway 1 road conditions before driving through Big Sur.',
      'Arrive at least 60 minutes before sunset in winter, as the small canyon parking lot fills quickly.'
    ],
    recommendations:
      'Look closely near the northern cliffs after winter rains when fresh garnet mineral grains create the richest purple sand streaks.',
    featured: false,
    popular: false,
    coordinates: '36.238° N, 121.812° W'
  },
  {
    id: 'matira-beach',
    name: 'Matira Beach',
    country: 'French Polynesia',
    region: 'Bora Bora, Society Islands',
    zone: 'west',
    category: 'Island',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Matira_Beach,_Bora_Bora,_French_Polynesia.jpg?width=1100',
    imageAlt: 'Matira Beach Bora Bora tranquil South Pacific turquoise lagoon and sandy shore',
    bestTime: 'May – October (Dry Trade-Wind Season)',
    summary:
      'Bora Bora’s signature public white-sand spit extending into a luminous South Pacific lagoon beneath Mount Otemanu.',
    introduction:
      'Curling gracefully around the southern tip of Bora Bora’s main island, Matira Beach proves that French Polynesia’s most idyllic lagoon views are open to every traveler. Shallow, crystal-clear waters remain warm year-round, fringed by coconut palms and gentle coral heads.',
    locationDetails:
      'Located at Point Matira on the southern peninsula of Bora Bora, 20 minutes by shuttle boat and road from Motu Mute Airport.',
    naturalBeauty:
      'A gentle sandbar juts straight into the lagoon, offering unobstructed 270-degree views of cobalt barrier reefs and rugged volcanic peaks rising inland.',
    activities: ['Lagoon Snorkeling', 'Outrigger Canoeing', 'Lagoon Sunset Watching', 'Point Matira Sandbar Walk'],
    nearbyAttractions: ['Mount Otemanu', 'Coral Gardens Lagoon', 'Anau Village', 'Vaitape Harbor'],
    travelTips: [
      'Bring reef shoes if exploring coral patches near the outer edges of the point.',
      'Plan a late-afternoon walk onto the western face of Point Matira for warm pastel sunsets over Raiatea and Tahaa.',
      'Respect local Polynesian marine zones and never stand on living coral heads.'
    ],
    recommendations:
      'Rent a kayak at mid-morning to paddle out toward the deeper turquoise edge where spotted eagle rays frequently cruise.',
    featured: false,
    popular: false,
    coordinates: '16.539° S, 151.737° W'
  }
];

export const EXTRA_GALLERY_ITEMS = [
  {
    id: 'gal-sunset-sail',
    title: 'Grace Bay Twilight Horizon',
    location: 'Providenciales, Turks & Caicos',
    category: 'Sunset',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Sunset_in_Grace_Bay,_Turks_and_Caicos_Islands.jpg?width=1100',
    caption: 'Warm golden twilight settling over calm Caribbean waters along Grace Bay.'
  },
  {
    id: 'gal-coral-reef',
    title: 'Living Coral Reef Sanctuary',
    location: 'Indo-Pacific Reef Ecosystem',
    category: 'Adventure',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Colorful_underwater_landscape_of_a_coral_reef.jpg?width=1100',
    caption: 'Vibrant shallow reef formations thriving in sunlit tropical coastal waters.'
  }
];

export function getBeachesByZone(zoneId) {
  return BEACHES.filter((b) => b.zone === zoneId);
}

export function getBeachById(id) {
  return BEACHES.find((b) => b.id === id) || null;
}

export function attachImageFallback(imgEl) {
  if (!imgEl) return;
  imgEl.addEventListener('error', () => {
    if (imgEl.dataset.fallbackApplied === 'true') return;
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = MEDIA_ASSETS.fallback;
  });
}
