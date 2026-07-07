export const EXPERIENCE_CATEGORIES = [
  "Adventure",
  "Culture",
  "Food",
  "Wellness",
  "Nature",
] as const;

export type ExperienceCategory = (typeof EXPERIENCE_CATEGORIES)[number];

export interface Experience {
  id: string;
  title: string;
  description: string;
  category: ExperienceCategory;
  location: string;
  price: number;
  rating: number;
  imageUrl: string;
  searchText: string;
}

type ExperienceSeed = Omit<Experience, "location" | "searchText"> & {
  destination: string;
};

const rawExperiences: ExperienceSeed[] = [
  {
    id: "exp-001",
    title: "Sunrise Volcano Trek",
    description: "Guided pre-dawn hike to a volcanic ridge with panoramic city views.",
    category: "Adventure",
    destination: "Quito, Ecuador",
    price: 95,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=1"
  },
  {
    id: "exp-002",
    title: "Old Town Heritage Walk",
    description: "Architect-led walking tour through plazas, churches, and hidden courtyards.",
    category: "Culture",
    destination: "Seville, Spain",
    price: 38,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=2"
  },
  {
    id: "exp-003",
    title: "Street Food Night Crawl",
    description: "Sample local skewers, noodles, and desserts at five family-run stalls.",
    category: "Food",
    destination: "Bangkok, Thailand",
    price: 42,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=3"
  },
  {
    id: "exp-004",
    title: "Forest Hot Spring Retreat",
    description: "Half-day wellness session with thermal pools, tea ritual, and breathwork.",
    category: "Wellness",
    destination: "Hakone, Japan",
    price: 130,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=4"
  },
  {
    id: "exp-005",
    title: "Coastal Cliff Hike",
    description: "Scenic trail along sea cliffs ending at a hidden pebble cove.",
    category: "Nature",
    destination: "Lagos, Portugal",
    price: 55,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=5"
  },
  {
    id: "exp-006",
    title: "Glacier Kayak Expedition",
    description: "Paddle among floating ice with expert guides and dry-suit gear included.",
    category: "Adventure",
    destination: "Reykjavik, Iceland",
    price: 165,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=6"
  },
  {
    id: "exp-007",
    title: "Royal Palaces Discovery",
    description: "Skip-the-line access to iconic halls with stories of dynasties and art.",
    category: "Culture",
    destination: "Vienna, Austria",
    price: 49,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=7"
  },
  {
    id: "exp-008",
    title: "Pasta Lab with Nonna",
    description: "Hands-on class to make fresh tagliatelle, ravioli, and seasonal sauces.",
    category: "Food",
    destination: "Bologna, Italy",
    price: 78,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=8"
  },
  {
    id: "exp-009",
    title: "Beach Sunrise Yoga",
    description: "Small-group vinyasa session on the sand followed by tropical fruit bowls.",
    category: "Wellness",
    destination: "Canggu, Indonesia",
    price: 32,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=9"
  },
  {
    id: "exp-010",
    title: "Waterfall and Jungle Loop",
    description: "Guided rainforest walk to twin waterfalls with optional natural swim.",
    category: "Nature",
    destination: "La Fortuna, Costa Rica",
    price: 64,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=10"
  },
  {
    id: "exp-011",
    title: "Desert Dune Buggy Ride",
    description: "High-energy dune driving with safety briefing and sunset photo stop.",
    category: "Adventure",
    destination: "Dubai, United Arab Emirates",
    price: 120,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=11"
  },
  {
    id: "exp-012",
    title: "Mayan Ruins Immersion",
    description: "Archaeologist-guided visit to temples, carvings, and ceremonial grounds.",
    category: "Culture",
    destination: "Merida, Mexico",
    price: 58,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=12"
  },
  {
    id: "exp-013",
    title: "Market to Table Cooking",
    description: "Shop local produce with a chef and cook a three-course regional menu.",
    category: "Food",
    destination: "Lyon, France",
    price: 92,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=13"
  },
  {
    id: "exp-014",
    title: "Mountain Spa Circuit",
    description: "Sauna, cold plunge, and herbal steam in an alpine wellness center.",
    category: "Wellness",
    destination: "Innsbruck, Austria",
    price: 88,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=14"
  },
  {
    id: "exp-015",
    title: "Birdwatching Wetland Safari",
    description: "Early morning boat route through protected marshes with binoculars provided.",
    category: "Nature",
    destination: "Cartagena, Colombia",
    price: 47,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=15"
  },
  {
    id: "exp-016",
    title: "Canyon Caving Adventure",
    description: "Descend limestone caves with rope support and underground river crossings.",
    category: "Adventure",
    destination: "Pokhara, Nepal",
    price: 110,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=16"
  },
  {
    id: "exp-017",
    title: "Samurai District Story Tour",
    description: "Learn feudal history while exploring preserved merchant and warrior houses.",
    category: "Culture",
    destination: "Kanazawa, Japan",
    price: 44,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=17"
  },
  {
    id: "exp-018",
    title: "Tapas and Wine Pairing",
    description: "Guided tasting of regional small plates paired with boutique local wines.",
    category: "Food",
    destination: "Madrid, Spain",
    price: 67,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=18"
  },
  {
    id: "exp-019",
    title: "Sound Bath at Sunset",
    description: "Meditative session with crystal bowls and ocean breeze in an open pavilion.",
    category: "Wellness",
    destination: "Tulum, Mexico",
    price: 54,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=19"
  },
  {
    id: "exp-020",
    title: "National Park Ridge Walk",
    description: "Moderate mountain route with lookouts over valleys and glacial lakes.",
    category: "Nature",
    destination: "Banff, Canada",
    price: 73,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=20"
  },
  {
    id: "exp-021",
    title: "Cenote Cliff Jump Circuit",
    description: "Adrenaline-filled route across freshwater sinkholes with certified guides.",
    category: "Adventure",
    destination: "Valladolid, Mexico",
    price: 84,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=21"
  },
  {
    id: "exp-022",
    title: "Historic Cathedral Route",
    description: "Explore medieval cathedrals and cloisters with local art historians.",
    category: "Culture",
    destination: "Prague, Czech Republic",
    price: 41,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=22"
  },
  {
    id: "exp-023",
    title: "Seaside Seafood Workshop",
    description: "Learn to grill octopus, shellfish, and market fish with coastal chefs.",
    category: "Food",
    destination: "Porto, Portugal",
    price: 82,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=23"
  },
  {
    id: "exp-024",
    title: "Thermal Cave Relaxation",
    description: "Float therapy and mineral-rich baths in naturally heated underground pools.",
    category: "Wellness",
    destination: "Miskolc, Hungary",
    price: 59,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=24"
  },
  {
    id: "exp-025",
    title: "Mangrove Paddle Discovery",
    description: "Silent kayak route through mangroves to spot herons, crabs, and sea turtles.",
    category: "Nature",
    destination: "Key West, United States",
    price: 66,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=25"
  },
  {
    id: "exp-026",
    title: "Alpine Via Ferrata",
    description: "Climb fixed mountain routes with harness support and expert instruction.",
    category: "Adventure",
    destination: "Chamonix, France",
    price: 145,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=26"
  },
  {
    id: "exp-027",
    title: "Silk Road Museum Pass",
    description: "Curated route through top museums highlighting caravans and trade history.",
    category: "Culture",
    destination: "Istanbul, Turkey",
    price: 36,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=27"
  },
  {
    id: "exp-028",
    title: "Dim Sum Masterclass",
    description: "Fold dumplings, steam buns, and prepare dipping sauces with a local team.",
    category: "Food",
    destination: "Hong Kong, China",
    price: 74,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=28"
  },
  {
    id: "exp-029",
    title: "Cliffside Meditation Session",
    description: "Guided mindfulness with breath coaching above dramatic ocean viewpoints.",
    category: "Wellness",
    destination: "Ericeira, Portugal",
    price: 40,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=29"
  },
  {
    id: "exp-030",
    title: "Lakeside Pine Trail",
    description: "Gentle hike through conifer forests ending at a crystal alpine lake.",
    category: "Nature",
    destination: "Bled, Slovenia",
    price: 35,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=30"
  },
  {
    id: "exp-031",
    title: "Whitewater River Run",
    description: "Class III rapids with rafting leaders and full protective equipment.",
    category: "Adventure",
    destination: "Queenstown, New Zealand",
    price: 102,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=31"
  },
  {
    id: "exp-032",
    title: "Underground City Exploration",
    description: "Discover carved tunnels and chambers used by early civilizations.",
    category: "Culture",
    destination: "Nevsehir, Turkey",
    price: 57,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=32"
  },
  {
    id: "exp-033",
    title: "Coffee Farm and Cupping",
    description: "Tour highland coffee estates and taste single-origin roasts.",
    category: "Food",
    destination: "Antigua, Guatemala",
    price: 53,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=33"
  },
  {
    id: "exp-034",
    title: "Salt Therapy and Sauna",
    description: "Detox circuit combining halotherapy rooms and traditional steam sauna.",
    category: "Wellness",
    destination: "Tallinn, Estonia",
    price: 48,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=34"
  },
  {
    id: "exp-035",
    title: "Island Reef Snorkel",
    description: "Boat excursion to coral gardens with marine life interpretation.",
    category: "Nature",
    destination: "Cairns, Australia",
    price: 118,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=35"
  },
  {
    id: "exp-036",
    title: "Jungle Zipline Circuit",
    description: "Fly across canopy platforms on a multi-line tropical zip route.",
    category: "Adventure",
    destination: "Monteverde, Costa Rica",
    price: 89,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=36"
  },
  {
    id: "exp-037",
    title: "Imperial History by Tram",
    description: "Ride vintage trams while hearing stories of empires and revolutions.",
    category: "Culture",
    destination: "Budapest, Hungary",
    price: 29,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=37"
  },
  {
    id: "exp-038",
    title: "Chocolate Origins Journey",
    description: "Taste bean-to-bar creations and learn traditional roasting methods.",
    category: "Food",
    destination: "Oaxaca, Mexico",
    price: 46,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=38"
  },
  {
    id: "exp-039",
    title: "Ayurvedic Rebalance Day",
    description: "Personalized massage, herbal oils, and guided stretching session.",
    category: "Wellness",
    destination: "Kochi, India",
    price: 70,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=39"
  },
  {
    id: "exp-040",
    title: "Desert Oasis Ecology Walk",
    description: "Naturalist-led walk to springs and dunes with wildlife tracking tips.",
    category: "Nature",
    destination: "Tozeur, Tunisia",
    price: 51,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=40"
  },
  {
    id: "exp-041",
    title: "Canyon Rappel Experience",
    description: "Descend sandstone walls with professional rope systems and coaching.",
    category: "Adventure",
    destination: "Moab, United States",
    price: 132,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=41"
  },
  {
    id: "exp-042",
    title: "Ancient Agora Interpretation",
    description: "Interactive guided route through archaeological foundations and forums.",
    category: "Culture",
    destination: "Athens, Greece",
    price: 39,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=42"
  },
  {
    id: "exp-043",
    title: "Spice Bazaar Tasting",
    description: "Explore aromatic markets and sample curated spice-forward street bites.",
    category: "Food",
    destination: "Marrakesh, Morocco",
    price: 43,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=43"
  },
  {
    id: "exp-044",
    title: "Riverfront Tai Chi",
    description: "Morning movement class with gentle instruction for all levels.",
    category: "Wellness",
    destination: "Shanghai, China",
    price: 27,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=44"
  },
  {
    id: "exp-045",
    title: "Cloud Forest Boardwalk",
    description: "Walk suspended trails through misty canopies and orchid habitats.",
    category: "Nature",
    destination: "Boquete, Panama",
    price: 52,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=45"
  },
  {
    id: "exp-046",
    title: "Ice Climbing Intro",
    description: "Learn crampon and axe techniques on beginner-friendly frozen walls.",
    category: "Adventure",
    destination: "Rjukan, Norway",
    price: 170,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=46"
  },
  {
    id: "exp-047",
    title: "Folklore and Craft District",
    description: "Meet artisans and explore workshops preserving regional traditions.",
    category: "Culture",
    destination: "Cusco, Peru",
    price: 34,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=47"
  },
  {
    id: "exp-048",
    title: "Farmhouse Brunch Experience",
    description: "Seasonal brunch from local produce at a countryside estate.",
    category: "Food",
    destination: "Napa, United States",
    price: 85,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=48"
  },
  {
    id: "exp-049",
    title: "Nordic Wellness Circuit",
    description: "Contrast therapy with sauna, cold plunge, and guided recovery routines.",
    category: "Wellness",
    destination: "Helsinki, Finland",
    price: 62,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=49"
  },
  {
    id: "exp-050",
    title: "Volcanic Crater Rim Walk",
    description: "High-altitude loop around a dormant crater with geology commentary.",
    category: "Nature",
    destination: "Ponta Delgada, Portugal",
    price: 60,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=50"
  },
  {
    id: "exp-051",
    title: "Desert Sandboarding Session",
    description: "Learn board control on rolling dunes with safety support.",
    category: "Adventure",
    destination: "Ica, Peru",
    price: 68,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=51"
  },
  {
    id: "exp-052",
    title: "Colonial Architecture Trail",
    description: "Guided walking route through preserved facades and civic landmarks.",
    category: "Culture",
    destination: "Havana, Cuba",
    price: 31,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=52"
  },
  {
    id: "exp-053",
    title: "Sushi Counter Apprenticeship",
    description: "Hands-on sushi basics including rice prep, knife skills, and plating.",
    category: "Food",
    destination: "Osaka, Japan",
    price: 99,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=53"
  },
  {
    id: "exp-054",
    title: "Herbal Hammam Ritual",
    description: "Traditional steam cleansing with eucalyptus scrub and relaxation tea.",
    category: "Wellness",
    destination: "Fez, Morocco",
    price: 57,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=54"
  },
  {
    id: "exp-055",
    title: "River Delta Wildlife Cruise",
    description: "Boat safari through reed channels to observe migratory birds.",
    category: "Nature",
    destination: "Tulcea, Romania",
    price: 63,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=55"
  },
  {
    id: "exp-056",
    title: "Mountain Bike Ridge Descent",
    description: "Guided downhill route with technical sections and valley viewpoints.",
    category: "Adventure",
    destination: "Medellin, Colombia",
    price: 76,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=56"
  },
  {
    id: "exp-057",
    title: "Sacred Temples at Dawn",
    description: "Early access to temple complexes with spiritual history insights.",
    category: "Culture",
    destination: "Siem Reap, Cambodia",
    price: 45,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=57"
  },
  {
    id: "exp-058",
    title: "Cheese and Vineyard Route",
    description: "Guided tastings across family vineyards and artisan dairies.",
    category: "Food",
    destination: "Mendoza, Argentina",
    price: 87,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=58"
  },
  {
    id: "exp-059",
    title: "Harbor Breathwork Class",
    description: "Focused breath training and mobility practice by the marina.",
    category: "Wellness",
    destination: "Auckland, New Zealand",
    price: 36,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=59"
  },
  {
    id: "exp-060",
    title: "Redwood Grove Hike",
    description: "Leisurely walk among ancient giant trees with naturalist commentary.",
    category: "Nature",
    destination: "Rotorua, New Zealand",
    price: 44,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=60"
  },
  {
    id: "exp-061",
    title: "Coasteering Challenge",
    description: "Cliff jumps, sea cave swims, and shoreline scrambling in small groups.",
    category: "Adventure",
    destination: "Galway, Ireland",
    price: 93,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=61"
  },
  {
    id: "exp-062",
    title: "Opera House Backstage Tour",
    description: "Behind-the-scenes access to rehearsal rooms and costume archives.",
    category: "Culture",
    destination: "Sydney, Australia",
    price: 52,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=62"
  },
  {
    id: "exp-063",
    title: "Night Market Flavor Hunt",
    description: "Curated tasting route featuring iconic snacks and local sweets.",
    category: "Food",
    destination: "Taipei, Taiwan",
    price: 39,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=63"
  },
  {
    id: "exp-064",
    title: "Lakeside Float Therapy",
    description: "Guided recovery session with flotation, stretching, and herbal infusion.",
    category: "Wellness",
    destination: "Geneva, Switzerland",
    price: 94,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=64"
  },
  {
    id: "exp-065",
    title: "Fiord Viewpoint Trek",
    description: "Half-day mountain trek to dramatic overlooks and waterfall valleys.",
    category: "Nature",
    destination: "Bergen, Norway",
    price: 79,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=65"
  },
  {
    id: "exp-066",
    title: "Paragliding Panorama Flight",
    description: "Tandem flight over coastlines with certified pilots and full briefing.",
    category: "Adventure",
    destination: "Oludeniz, Turkey",
    price: 112,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=66"
  },
  {
    id: "exp-067",
    title: "Revolution and Art District",
    description: "Local historian tour through murals, monuments, and civic squares.",
    category: "Culture",
    destination: "Santiago, Chile",
    price: 33,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=67"
  },
  {
    id: "exp-068",
    title: "Brewery and Bites Circuit",
    description: "Craft beer tasting paired with chef-designed regional appetizers.",
    category: "Food",
    destination: "Brussels, Belgium",
    price: 61,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=68"
  },
  {
    id: "exp-069",
    title: "Lagoon Sunset Pilates",
    description: "Low-impact mat class with certified instructor and scenic waterfront.",
    category: "Wellness",
    destination: "Split, Croatia",
    price: 34,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=69"
  },
  {
    id: "exp-070",
    title: "Highland Tea Valley Walk",
    description: "Nature walk through terraced tea fields with tasting at a local estate.",
    category: "Nature",
    destination: "Nuwara Eliya, Sri Lanka",
    price: 41,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=70"
  },
  {
    id: "exp-071",
    title: "Icefjord Snowmobile Tour",
    description: "Ride across frozen plains with glacier vistas and safety escort.",
    category: "Adventure",
    destination: "Ilulissat, Greenland",
    price: 185,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=71"
  },
  {
    id: "exp-072",
    title: "Colonial Fortresses Route",
    description: "Explore coastal fortifications and maritime history museums.",
    category: "Culture",
    destination: "Accra, Ghana",
    price: 37,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=72"
  },
  {
    id: "exp-073",
    title: "Pierogi and Soup Workshop",
    description: "Cook classic comfort dishes with a local culinary host.",
    category: "Food",
    destination: "Krakow, Poland",
    price: 49,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=73"
  },
  {
    id: "exp-074",
    title: "Urban Zen Rooftop Session",
    description: "Mindful movement and guided reflection above the city skyline.",
    category: "Wellness",
    destination: "Seoul, South Korea",
    price: 38,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=74"
  },
  {
    id: "exp-075",
    title: "Rainforest Canopy Walk",
    description: "Elevated bridges through old-growth forest with biodiversity talk.",
    category: "Nature",
    destination: "Kinabalu, Malaysia",
    price: 58,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=75"
  },
  {
    id: "exp-076",
    title: "Sail and Snorkel Day",
    description: "Catamaran adventure with reef stops and onboard marine briefing.",
    category: "Adventure",
    destination: "Nassau, Bahamas",
    price: 125,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=76"
  },
  {
    id: "exp-077",
    title: "Historic Theater Circuit",
    description: "Guided tour of landmark theaters and performance heritage spaces.",
    category: "Culture",
    destination: "Buenos Aires, Argentina",
    price: 35,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=77"
  },
  {
    id: "exp-078",
    title: "Ceviche by the Bay",
    description: "Prepare regional ceviche styles with fresh catch and citrus blends.",
    category: "Food",
    destination: "Lima, Peru",
    price: 56,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=78"
  },
  {
    id: "exp-079",
    title: "Mediterranean Spa Escape",
    description: "Hydrotherapy pools, aromatic steam, and relaxation lounge access.",
    category: "Wellness",
    destination: "Valletta, Malta",
    price: 72,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=79"
  },
  {
    id: "exp-080",
    title: "Cliff Garden Nature Route",
    description: "Botanical hike through protected coastal flora and sea lookouts.",
    category: "Nature",
    destination: "Funchal, Portugal",
    price: 43,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=80"
  },
  {
    id: "exp-081",
    title: "Cave Diving Discovery",
    description: "Introductory cavern dive with certified instructors and full gear.",
    category: "Adventure",
    destination: "Gozo, Malta",
    price: 150,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=81"
  },
  {
    id: "exp-082",
    title: "UNESCO Old Quarter Walk",
    description: "Walk through preserved streets and hear stories behind key landmarks.",
    category: "Culture",
    destination: "Hanoi, Vietnam",
    price: 28,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=82"
  },
  {
    id: "exp-083",
    title: "Bakery and Coffee Trail",
    description: "Morning tour of artisan bakeries and specialty coffee roasters.",
    category: "Food",
    destination: "Copenhagen, Denmark",
    price: 64,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=83"
  },
  {
    id: "exp-084",
    title: "Desert Silence Meditation",
    description: "Guided stillness practice in remote dunes with sunset tea.",
    category: "Wellness",
    destination: "Wadi Rum, Jordan",
    price: 47,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=84"
  },
  {
    id: "exp-085",
    title: "Glacial Lagoon Boat Ride",
    description: "Navigate icy waters and learn about climate and geology changes.",
    category: "Nature",
    destination: "Hofn, Iceland",
    price: 96,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=85"
  },
  {
    id: "exp-086",
    title: "Savannah ATV Expedition",
    description: "Guided all-terrain route across open plains and scenic ridges.",
    category: "Adventure",
    destination: "Nairobi, Kenya",
    price: 108,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=86"
  },
  {
    id: "exp-087",
    title: "Medina Storytelling Walk",
    description: "Evening route through alleys and courtyards with oral history guides.",
    category: "Culture",
    destination: "Tunis, Tunisia",
    price: 30,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=87"
  },
  {
    id: "exp-088",
    title: "Flavors of the Levant",
    description: "Shared-table tasting with mezze, grills, and regional desserts.",
    category: "Food",
    destination: "Beirut, Lebanon",
    price: 59,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=88"
  },
  {
    id: "exp-089",
    title: "Canal-side Mindful Walking",
    description: "Slow-paced guided walk with grounding and focus techniques.",
    category: "Wellness",
    destination: "Utrecht, Netherlands",
    price: 26,
    rating: 4.4,
    imageUrl: "https://picsum.photos/400/300?random=89"
  },
  {
    id: "exp-090",
    title: "Mountain Meadow Picnic Hike",
    description: "Easy scenic trail ending with local picnic products in open meadows.",
    category: "Nature",
    destination: "Lucerne, Switzerland",
    price: 69,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=90"
  },
  {
    id: "exp-091",
    title: "Waterfall Canyoning Route",
    description: "Slide, jump, and rappel through river canyons with expert oversight.",
    category: "Adventure",
    destination: "Madeira, Portugal",
    price: 119,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=91"
  },
  {
    id: "exp-092",
    title: "Monastery Art and Chant",
    description: "Visit historic monasteries and experience traditional sacred music.",
    category: "Culture",
    destination: "Lalibela, Ethiopia",
    price: 62,
    rating: 4.9,
    imageUrl: "https://picsum.photos/400/300?random=92"
  },
  {
    id: "exp-093",
    title: "Paella on the Pier",
    description: "Cook seafood paella over open flame with local culinary mentors.",
    category: "Food",
    destination: "Valencia, Spain",
    price: 73,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=93"
  },
  {
    id: "exp-094",
    title: "Thermal Mud and Mineral Bath",
    description: "Restorative mud treatment and warm mineral pools in a volcanic spa.",
    category: "Wellness",
    destination: "Rotorua, New Zealand",
    price: 81,
    rating: 4.6,
    imageUrl: "https://picsum.photos/400/300?random=94"
  },
  {
    id: "exp-095",
    title: "Island Mangrove Ecology Tour",
    description: "Guided exploration of tidal forests and coastal conservation projects.",
    category: "Nature",
    destination: "Zanzibar, Tanzania",
    price: 54,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=95"
  },
  {
    id: "exp-096",
    title: "Summit Sunrise Climb",
    description: "Night ascent to reach a panoramic summit at first light.",
    category: "Adventure",
    destination: "Lombok, Indonesia",
    price: 98,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=96"
  },
  {
    id: "exp-097",
    title: "Historic Harbor Legends",
    description: "Story-rich port district walk focused on trade and migration history.",
    category: "Culture",
    destination: "Liverpool, United Kingdom",
    price: 27,
    rating: 4.5,
    imageUrl: "https://picsum.photos/400/300?random=97"
  },
  {
    id: "exp-098",
    title: "Korean BBQ and Kimchi Class",
    description: "Cook and ferment staple dishes with a home chef in small groups.",
    category: "Food",
    destination: "Busan, South Korea",
    price: 65,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=98"
  },
  {
    id: "exp-099",
    title: "Forest Bathing Retreat",
    description: "Guided slow immersion in woodland trails to reduce stress and reset focus.",
    category: "Wellness",
    destination: "Vancouver, Canada",
    price: 58,
    rating: 4.7,
    imageUrl: "https://picsum.photos/400/300?random=99"
  },
  {
    id: "exp-100",
    title: "Coral Coast Nature Boat",
    description: "Small-group coastal navigation with snorkeling and marine life spotting.",
    category: "Nature",
    destination: "Diani, Kenya",
    price: 77,
    rating: 4.8,
    imageUrl: "https://picsum.photos/400/300?random=100"
  }
];

export const experiences: Experience[] = rawExperiences.map(
  ({ destination, ...experience }) => ({
    ...experience,
    location: destination,
    searchText: [
      experience.title,
      destination,
      experience.category,
      experience.description,
    ]
      .join(" ")
      .toLowerCase(),
  }),
);
