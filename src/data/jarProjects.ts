export type CurrencyCode = 'EGP' | 'USD' | 'EUR' | 'AED';

export const FX_RATES: Record<CurrencyCode, { rate: number; symbol: string }> = {
  EGP: { rate: 1, symbol: 'EGP' },
  USD: { rate: 0.0205, symbol: 'USD' },
  EUR: { rate: 0.0189, symbol: 'EUR' },
  AED: { rate: 0.0753, symbol: 'AED' },
};

export function formatMoney(amountEGP: number, currency: CurrencyCode): string {
  const { rate, symbol } = FX_RATES[currency];
  const val = Math.round(amountEGP * rate);
  return `${symbol} ${val.toLocaleString()}`;
}

export interface JarUnit {
  unitNo: string;
  projectId: string;
  building: string;
  unitType: string;
  bedrooms: number;
  floor: string;
  buaSqm: number;
  gardenOrRoofSqm: number;
  priceEGP: number;
  status: 'Available' | 'Hold' | 'Sold';
  delivery: string;
  downPaymentPct: number;
  installmentYears: number;
  view: string;
}

export type JarPropertyType = 'Residential' | 'Commercial' | 'Administrative' | 'Retail';

export interface JarProject {
  id: string;
  propertyTypes: JarPropertyType[];
  country: string;
  city: string;
  area: string;
  name: string;
  developer: string;
  developerFounded: string;
  developerBio: string;
  landArea: string;
  location: string;
  region: 'Red Sea' | 'North Coast' | 'New Cairo';
  badge: string;
  accent: string;
  heroImage: string;
  description: string;
  masterPlanNotes: string[];
  floorPlanTypes: Array<{ title: string; area: string; layout: string; startingEGP: number }>;
  finishingSpecs: Array<{ category: string; detail: string }>;
  units: JarUnit[];
}

export const JAR_PROJECTS: JarProject[] = [
  {
    id: 'veranda-sahl-hasheesh',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'Hurghada',
    area: 'Sahl Hasheesh',
    name: 'Veranda Sahl Hasheesh',
    developer: 'Selena Development',
    developerFounded: 'Red Sea Boutique Resort Developer',
    developerBio:
      'Selena Development specializes in low-density Mediterranean-inspired coastal sanctuaries along Egypt’s Red Sea Riviera, combining timeless architectural craft, cascading lagoons, and managed resort hospitality in Sahl Hasheesh Bay.',
    landArea: '130,000 m²',
    location: 'Sahl Hasheesh Bay, Red Sea',
    region: 'Red Sea',
    badge: 'Flagship Coastal Resort · 130,000 m²',
    accent: '#0E8FA8',
    heroImage: '/assets/hero-veranda.jpg',
    description:
      'Mediterranean-inspired Red Sea sanctuary featuring cascading turquoise lagoons, private beach club, clock tower piazza, and curated residence courts.',
    masterPlanNotes: [
      '130,000 m² gated enclave with 82% landscaped lagoons, pools & gardens',
      'Signature courts: Alexandra, Isabella, Daniela & Sophia enclaves',
      'Private beach access, clubhouse, spa, gym & 24/7 resort concierge',
    ],
    floorPlanTypes: [
      { title: 'Studio Residence', area: '54 – 62 m²', layout: 'Open Living · Terrace · Pool View', startingEGP: 5_400_000 },
      { title: '1-Bedroom Lagoon Suite', area: '78 – 92 m²', layout: '1 Master · Reception · Lagoon Balcony', startingEGP: 7_200_000 },
      { title: '2-Bedroom Garden / Roof Villa', area: '118 – 145 m²', layout: '2 BR · Private Garden or Roof Terrace', startingEGP: 10_800_000 },
    ],
    finishingSpecs: [
      { category: 'Flooring', detail: 'Imported porcelain & Mediterranean travertine-tone ceramic throughout' },
      { category: 'Joinery & Glazing', detail: 'Double-glazed coastal aluminum profiles with thermal break' },
      { category: 'Kitchen & Sanitary', detail: 'European mixers, granite countertops & concealed cisterns' },
      { category: 'MEP & Climate', detail: 'Pre-installed split A/C infrastructure & fiber-optic internet' },
    ],
    units: [
      { unitNo: 'VR-D104', projectId: 'veranda-sahl-hasheesh', building: 'Court D · Daniela', unitType: '1-Bedroom Suite', bedrooms: 1, floor: '1st Floor', buaSqm: 84, gardenOrRoofSqm: 0, priceEGP: 7_450_000, status: 'Available', delivery: 'Q4 2027', downPaymentPct: 15, installmentYears: 6, view: 'Lagoon & Pool' },
      { unitNo: 'VR-A208', projectId: 'veranda-sahl-hasheesh', building: 'Court A · Alexandra', unitType: '2-Bedroom Penthouse', bedrooms: 2, floor: '2nd + Roof', buaSqm: 126, gardenOrRoofSqm: 55, priceEGP: 11_600_000, status: 'Available', delivery: 'Q4 2027', downPaymentPct: 15, installmentYears: 6, view: 'Panoramic Lagoon' },
      { unitNo: 'VR-F012', projectId: 'veranda-sahl-hasheesh', building: 'Court F · Isabella', unitType: 'Studio Garden', bedrooms: 0, floor: 'Ground', buaSqm: 58, gardenOrRoofSqm: 28, priceEGP: 5_650_000, status: 'Hold', delivery: 'Q2 2027', downPaymentPct: 15, installmentYears: 6, view: 'Courtyard Garden' },
    ],
  },
  {
    id: 'marassi-north-coast',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'North Coast',
    area: 'Sidi Abdel Rahman',
    name: 'Marassi',
    developer: 'Emaar Misr',
    developerFounded: 'Established in Egypt 2005 · EGX Listed',
    developerBio:
      'Emaar Misr is the Egyptian subsidiary of Dubai-based Emaar Properties, renowned for master-planned luxury destinations across New Cairo, Cairo, and the Mediterranean North Coast including Marassi, Uptown Cairo, and Mivida.',
    landArea: '1,544 Feddans (6.5M m²)',
    location: 'Sidi Abdel Rahman, North Coast',
    region: 'North Coast',
    badge: '1,544 Feddans · International Marina',
    accent: '#1B5E85',
    heroImage: '/assets/hero-marassi.jpg',
    description:
      'Egypt’s benchmark Mediterranean destination spanning 1,544 feddans with an international yacht marina, 9 boutique hotels, 18-hole golf course, and crystal-white Sidi Abdel Rahman beaches.',
    masterPlanNotes: [
      '1,544 feddans (6.5M m²) integrated coastal masterplan with 5 beaches & 23 residential villages',
      'International Yacht Marina, Marassi Promenade & 18-hole championship golf course',
      'Direct accessibility via El Alamein International Airport (25 mins)',
    ],
    floorPlanTypes: [
      { title: 'Marina Front Chalet (2BR)', area: '125 – 145 m²', layout: '2 BR · Maid Room · Marina Terrace', startingEGP: 22_500_000 },
      { title: 'Beach Townhouse (3BR)', area: '210 – 240 m²', layout: '3 BR · Private Garden · Roof Lounge', startingEGP: 36_000_000 },
      { title: 'Standalone Sea Villa (4BR)', area: '340 – 450 m²', layout: '4 BR · Pool Deck · Direct Beach Access', startingEGP: 68_000_000 },
    ],
    finishingSpecs: [
      { category: 'Finishing Standard', detail: 'Turnkey Super-Lux coastal finishing with central VRF A/C' },
      { category: 'Flooring', detail: 'Natural marble receptions & engineered wood in bedrooms' },
      { category: 'Smart Living', detail: 'Integrated home automation, smart access & fiber backbone' },
    ],
    units: [
      { unitNo: 'MR-M412', projectId: 'marassi-north-coast', building: 'Marina West', unitType: '2-Bedroom Chalet', bedrooms: 2, floor: '2nd Floor', buaSqm: 138, gardenOrRoofSqm: 0, priceEGP: 24_800_000, status: 'Available', delivery: 'Q3 2028', downPaymentPct: 10, installmentYears: 8, view: 'Yacht Marina' },
      { unitNo: 'MR-B019', projectId: 'marassi-north-coast', building: 'Blanca Beachfront', unitType: '3-Bedroom Townhouse', bedrooms: 3, floor: 'G + 1 + Roof', buaSqm: 224, gardenOrRoofSqm: 95, priceEGP: 38_900_000, status: 'Available', delivery: 'Q4 2028', downPaymentPct: 10, installmentYears: 8, view: 'Lagoon & Sea' },
    ],
  },
  {
    id: 'mivida-emaar',
    propertyTypes: ['Residential', 'Commercial', 'Administrative', 'Retail'],
    country: 'Egypt',
    city: 'New Cairo',
    area: 'South 90th Street',
    name: 'Mivida',
    developer: 'Emaar Misr',
    developerFounded: 'Established in Egypt 2005 · EGX Listed',
    developerBio:
      'Emaar Misr is the Egyptian subsidiary of Dubai-based Emaar Properties, delivering fully integrated residential, commercial, and hospitality communities designed with Californian-Mediterranean architectural standards.',
    landArea: '860 Feddans',
    location: 'South 90th Street, New Cairo',
    region: 'New Cairo',
    badge: '860 Feddans · Eco-Sustainable Community',
    accent: '#B57B44',
    heroImage: '/assets/hero-mivida.jpg',
    description:
      'Award-winning 860-feddan New Cairo community inspired by Santa Barbara architecture, anchored by The Place commercial hub, Mivida Business Park, international schools, and a 33-acre central park.',
    masterPlanNotes: [
      '860 feddans directly on South 90th Street, 5 minutes from AUC New Cairo',
      '33-acre Central Park, The Lake District, international schools & Eterna Healthcare City',
      'Indicative showcase terms — live resale & developer inventory available',
    ],
    floorPlanTypes: [
      { title: 'Boulevard Residence (2BR)', area: '132 – 155 m²', layout: '2 BR · Turnkey Emaar Finish · Park View', startingEGP: 16_500_000 },
      { title: 'Courtyard Townhouse (3BR)', area: '245 – 280 m²', layout: '3 BR · Private Garden · Maid Room', startingEGP: 31_000_000 },
      { title: 'Standalone Park Villa (4BR)', area: '350 – 420 m²', layout: '4 BR · Pool Deck · Park Frontage', startingEGP: 52_000_000 },
    ],
    finishingSpecs: [
      { category: 'Turnkey Delivery', detail: 'Signature Emaar Santa Barbara facades & fully finished interiors' },
      { category: 'Sustainability', detail: 'Solar-lit promenades, native landscaping & greywater irrigation' },
      { category: 'Community', detail: '24/7 gated security, Mivida Club & walkable retail boulevards' },
    ],
    units: [
      { unitNo: 'MV-B208', projectId: 'mivida-emaar', building: 'Boulevard Residences', unitType: '2-Bedroom Park Apartment', bedrooms: 2, floor: '2nd Floor', buaSqm: 142, gardenOrRoofSqm: 0, priceEGP: 17_400_000, status: 'Available', delivery: 'Ready / Q4 2027', downPaymentPct: 15, installmentYears: 6, view: 'Central Park' },
      { unitNo: 'MV-P014', projectId: 'mivida-emaar', building: 'Parcel 18 Villas', unitType: '4-Bedroom Standalone Villa', bedrooms: 4, floor: 'G + 1 + Roof', buaSqm: 365, gardenOrRoofSqm: 210, priceEGP: 54_000_000, status: 'Available', delivery: 'Ready', downPaymentPct: 20, installmentYears: 5, view: 'Lake & Green Spine' },
    ],
  },
  {
    id: 'zed-east-ora',
    propertyTypes: ['Residential', 'Commercial', 'Administrative', 'Retail'],
    country: 'Egypt',
    city: 'New Cairo',
    area: 'Fifth Settlement',
    name: 'ZED East',
    developer: 'Ora Developers',
    developerFounded: 'Founded by Eng. Naguib Sawiris · Global Portfolio',
    developerBio:
      'Ora Developers creates vibrant, design-forward luxury destinations across Egypt, Europe, and the Caribbean, led by chairman Naguib Sawiris with a focus on expansive public parks, sports hubs, and turnkey modern living.',
    landArea: '360 – 420 Feddans',
    location: 'Fifth Settlement, New Cairo',
    region: 'New Cairo',
    badge: '360+ Feddans · 200-Feddan Park & Club',
    accent: '#2D6A5E',
    heroImage: '/assets/hero-zed.jpg',
    description:
      'Signature New Cairo master community centered around a 200-feddan landscaped park, ZED Sports Club, and fully finished residences delivered with kitchen cabinets and A/Cs.',
    masterPlanNotes: [
      'Direct access to Middle Ring Road & South 90th Street, New Cairo',
      'Over 50% dedicated to green parks, running tracks & ZED Sports Club',
      'Turnkey residences delivered with full finishing, kitchen cabinets & A/Cs',
    ],
    floorPlanTypes: [
      { title: 'Park Residence (2BR)', area: '118 – 139 m²', layout: '2 BR · Park Terrace · Full Finishing', startingEGP: 11_900_000 },
      { title: 'Corner Residence (3BR)', area: '165 – 190 m²', layout: '3 BR · Maid Room · Park Panorama', startingEGP: 17_200_000 },
    ],
    finishingSpecs: [
      { category: 'Turnkey Delivery', detail: 'Fully finished interiors including kitchen cabinetry & A/C units' },
      { category: 'Security', detail: '24/7 gated access control, CCTV & underground resident parking' },
    ],
    units: [
      { unitNo: 'ZE-P214', projectId: 'zed-east-ora', building: 'Park Residence B4', unitType: '3-Bedroom Park View', bedrooms: 3, floor: '2nd Floor', buaSqm: 174, gardenOrRoofSqm: 0, priceEGP: 18_100_000, status: 'Available', delivery: 'Q1 2028', downPaymentPct: 10, installmentYears: 8, view: 'Central Park' },
    ],
  },
  {
    id: 'hacienda-bay-palm-hills',
    propertyTypes: ['Residential', 'Retail'],
    country: 'Egypt',
    city: 'North Coast',
    area: 'Sidi Abdel Rahman',
    name: 'Hacienda Bay',
    developer: 'Palm Hills Developments',
    developerFounded: 'Founded 1997 · EGX Listed Leader',
    developerBio:
      'Palm Hills Developments is one of Egypt’s largest real estate developers with over 34 integrated communities across East Cairo, the North Coast, and Alexandria, celebrated for its iconic Hacienda coastal lifestyle brand.',
    landArea: '593 Feddans (2.4M m²)',
    location: 'Km 124, Sidi Abdel Rahman, North Coast',
    region: 'North Coast',
    badge: '593 Feddans · 18-Hole Sanford Golf',
    accent: '#8F5B30',
    heroImage: '/assets/hero-hacienda-bay.jpg',
    description:
      'Flagship 593-feddan Sidi Abdel Rahman coastal sanctuary combining an 18-hole Sanford Golf Designs course, Lakeyard dining hub, private turquoise beaches, and luxury villas.',
    masterPlanNotes: [
      '593 feddans (2.4M m²) at Km 124 Sidi Abdel Rahman Bay, North Coast',
      '18-hole championship golf course, Lakeyard promenade & boutique beach hotels',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Waterfront Chalet (2BR)', area: '115 – 145 m²', layout: '2 BR · Lagoon or Golf Terrace', startingEGP: 17_500_000 },
      { title: 'Beachfront Villa (4BR)', area: '320 – 410 m²', layout: '4 BR · Private Pool · Sea Horizon', startingEGP: 56_000_000 },
    ],
    finishingSpecs: [
      { category: 'Coastal Architecture', detail: 'Contemporary Mediterranean silhouettes with travertine & teak finishes' },
      { category: 'Hospitality', detail: 'Private beach clubhouses, concierge, golf academy & Lakeyard retail' },
    ],
    units: [
      { unitNo: 'HB-L108', projectId: 'hacienda-bay-palm-hills', building: 'Lakeyard Cabanas', unitType: '2-Bedroom Lagoon Chalet', bedrooms: 2, floor: '1st Floor', buaSqm: 128, gardenOrRoofSqm: 0, priceEGP: 18_600_000, status: 'Available', delivery: 'Q3 2028', downPaymentPct: 10, installmentYears: 8, view: 'Lagoon & Golf' },
    ],
  },
  {
    id: 'villette-sodic',
    propertyTypes: ['Residential', 'Retail'],
    country: 'Egypt',
    city: 'New Cairo',
    area: 'Golden Square',
    name: 'Villette',
    developer: 'SODIC',
    developerFounded: 'Founded 1996 · 28+ Years Track Record',
    developerBio:
      'SODIC (Sixth of October Development & Investment Company) is one of Egypt’s most trusted publicly listed developers, renowned for on-time delivery, architectural integrity, and community-first masterplans across New Cairo and the North Coast.',
    landArea: '301 Feddans',
    location: 'Golden Square, New Cairo',
    region: 'New Cairo',
    badge: '301 Feddans · Golden Square Flagship',
    accent: '#1B2A38',
    heroImage: '/assets/hero-villette.jpg',
    description:
      'Signature 301-feddan SODIC Golden Square enclave featuring Sky Condos, a 30-feddan Club S sports hub, four themed pocket parks, and architectural townhouses along Road 90.',
    masterPlanNotes: [
      '301 feddans in prime Golden Square minutes from AUC & South 90th Street',
      'Four themed pocket parks & 30-feddan Club S sports and social hub',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Sky Condo (3BR)', area: '160 – 185 m²', layout: '3 BR · Wide Terrace · Park View', startingEGP: 16_800_000 },
      { title: 'Corner Townhouse (4BR)', area: '255 – 285 m²', layout: '4 BR · Private Garden & Roof', startingEGP: 29_400_000 },
    ],
    finishingSpecs: [
      { category: 'Finishing', detail: 'Premium SODIC architectural elevations & turnkey condo options' },
      { category: 'Community', detail: '24/7 gated security, underground parking & retail promenade' },
    ],
    units: [
      { unitNo: 'VL-S302', projectId: 'villette-sodic', building: 'Sky Condos C2', unitType: '3-Bedroom Sky Condo', bedrooms: 3, floor: '3rd Floor', buaSqm: 172, gardenOrRoofSqm: 0, priceEGP: 17_500_000, status: 'Available', delivery: 'Q2 2028', downPaymentPct: 10, installmentYears: 8, view: 'Pocket Park' },
    ],
  },
  {
    id: 'swanlake-hassan-allam',
    propertyTypes: ['Residential', 'Retail'],
    country: 'Egypt',
    city: 'New Cairo',
    area: 'First Settlement',
    name: 'SwanLake Residences',
    developer: 'Hassan Allam Properties',
    developerFounded: 'Founded 2000 · Hassan Allam Holding Heritage Since 1936',
    developerBio:
      'Hassan Allam Properties brings nearly nine decades of Egyptian engineering heritage to ultra-luxury boutique communities across New Cairo, El Gouna, and the North Coast, celebrated for timeless minimalist architecture.',
    landArea: '454 Feddans',
    location: 'First Settlement, New Cairo',
    region: 'New Cairo',
    badge: '454 Feddans · Ultra-Luxury Gated Enclave',
    accent: '#9E6435',
    heroImage: '/assets/hero-swanlake.jpg',
    description:
      'Iconic 454-feddan Hassan Allam New Cairo sanctuary with 12 boutique neighborhoods, private lakes, the EveryDay commercial strip, and signature minimalist architecture.',
    masterPlanNotes: [
      '454 feddans with direct frontage on Suez Road & Ring Road in First Settlement',
      'Low-density boutique neighborhoods with private lakes & resident clubhouses',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Giselle Residence (3BR)', area: '175 – 215 m²', layout: '3 BR · Lake & Garden Views', startingEGP: 21_500_000 },
      { title: 'Signature Villa (4BR)', area: '340 – 420 m²', layout: '4 BR · Private Pool Plot', startingEGP: 46_000_000 },
    ],
    finishingSpecs: [
      { category: 'Architecture', detail: 'Signature minimalist stone facades & double-glazed floor-to-ceiling glass' },
      { category: 'Amenities', detail: 'Private resident clubhouses, wellness trails & boutique retail' },
    ],
    units: [
      { unitNo: 'SL-G204', projectId: 'swanlake-hassan-allam', building: 'Giselle Cluster 4', unitType: '3-Bedroom Lake View', bedrooms: 3, floor: '2nd Floor', buaSqm: 192, gardenOrRoofSqm: 0, priceEGP: 22_400_000, status: 'Available', delivery: 'Q3 2028', downPaymentPct: 10, installmentYears: 8, view: 'Private Lake' },
    ],
  },
  {
    id: 'ras-el-hekma-mountain-view',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'North Coast',
    area: 'Ras El Hekma',
    name: 'Mountain View Ras El Hekma',
    developer: 'Mountain View',
    developerFounded: 'Founded 2005 · Dar Al Mimar Group',
    developerBio:
      'Mountain View (DMG) is one of Egypt’s fastest-growing real estate innovators, partnering with global wellness and design firms to craft family-centric communities across East Cairo, Ras El Hekma, and Ain Sokhna.',
    landArea: '450 Feddans',
    location: 'Km 200, Ras El Hekma, North Coast',
    region: 'North Coast',
    badge: '450 Feddans · Greek Island Sanctuary',
    accent: '#0E8FA8',
    heroImage: '/assets/hero-ras-el-hekma.jpg',
    description:
      'Whitewashed 450-feddan Greek-island coastal sanctuary on Ras El Hekma Bay featuring 19 turquoise swimming lagoons, 800m+ sandy beachfront, and summer hospitality.',
    masterPlanNotes: [
      '450 feddans at Km 200 Ras El Hekma Bay with 800m+ sandy Mediterranean beachfront',
      '19 swimming lagoons, Greek Agora promenade & serviced coastal residences',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Lagoon Chalet (2BR)', area: '95 – 125 m²', layout: '2 BR · Turnkey Coastal Finish', startingEGP: 12_600_000 },
      { title: 'Beachfront Twin House (3BR)', area: '175 – 210 m²', layout: '3 BR · Roof Terrace & Garden', startingEGP: 24_800_000 },
    ],
    finishingSpecs: [
      { category: 'Coastal Turnkey', detail: 'Mediterranean whitewashed stone, ceramic tiles & marine-grade aluminum' },
      { category: 'Hospitality', detail: 'Crystal lagoons, beach clubhouses & managed rental services' },
    ],
    units: [
      { unitNo: 'MV-R115', projectId: 'ras-el-hekma-mountain-view', building: 'Evia Lagoon Row', unitType: '2-Bedroom Lagoon Chalet', bedrooms: 2, floor: '1st Floor', buaSqm: 112, gardenOrRoofSqm: 0, priceEGP: 13_400_000, status: 'Available', delivery: 'Q3 2028', downPaymentPct: 10, installmentYears: 8, view: 'Crystal Lagoon' },
    ],
  },
  {
    id: 'somabay-red-sea',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'Hurghada',
    area: 'Soma Bay Peninsula',
    name: 'Somabay',
    developer: 'Somabay Development',
    developerFounded: 'Abu Soma Development Company · Red Sea Pioneer',
    developerBio:
      'Somabay Development (Abu Soma) owns and master-plans the entire 10-million-square-meter Somabay peninsula on the Red Sea, uniting five 5-star luxury resorts, championship golf, world-class kitesurfing, and low-density seafront homes.',
    landArea: '2,500 Feddans (10M m²)',
    location: 'Soma Bay Peninsula, Red Sea',
    region: 'Red Sea',
    badge: '2,500 Feddans · Private Peninsula & Golf',
    accent: '#0B7187',
    heroImage: '/assets/hero-somabay.jpg',
    description:
      'Self-contained 10M m² Red Sea peninsula surrounded by turquoise reefs on three sides, featuring Gary Player Championship Golf, Marina, Kitesurfing House & boutique bayfront homes.',
    masterPlanNotes: [
      '2,500 feddans (10M m²) private peninsula 45 minutes south of Hurghada Airport',
      'Gary Player Championship Golf Course, Cascades Spa & Orca Dive Center',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Baywest Chalet (2BR)', area: '115 – 140 m²', layout: '2 BR · Sea & Golf Horizon', startingEGP: 15_500_000 },
      { title: 'Reef Villa (4BR)', area: '260 – 340 m²', layout: '4 BR · Direct Seafront Terrace', startingEGP: 38_000_000 },
    ],
    finishingSpecs: [
      { category: 'Turnkey Coastal', detail: 'Fully finished coastal interiors with marine-grade facades & A/Cs' },
      { category: 'Hospitality', detail: '5-star Kempinski, Sheraton, Cascades & Robinson resort access' },
    ],
    units: [
      { unitNo: 'SB-BW12', projectId: 'somabay-red-sea', building: 'Baywest Valley', unitType: '2-Bedroom Sea View Chalet', bedrooms: 2, floor: '1st Floor', buaSqm: 128, gardenOrRoofSqm: 0, priceEGP: 16_200_000, status: 'Available', delivery: 'Q4 2027', downPaymentPct: 10, installmentYears: 7, view: 'Red Sea & Golf' },
    ],
  },
  {
    id: 'el-gouna-orascom',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'El Gouna',
    area: 'El Gouna',
    name: 'El Gouna',
    developer: 'Orascom Development',
    developerFounded: 'Founded 1989 · 35+ Years Integrated Town Builder',
    developerBio:
      'Orascom Development is a global leader in building fully integrated towns across Egypt, Switzerland, Oman, Montenegro, and the UAE, pioneering Egypt’s flagship Red Sea town El Gouna over 35 years ago.',
    landArea: '9,000+ Feddans (36.9M m²)',
    location: 'El Gouna, Red Sea',
    region: 'Red Sea',
    badge: '36.9M m² · Flagship Lagoon Town',
    accent: '#C17D47',
    heroImage: '/assets/hero-el-gouna.jpg',
    description:
      'Egypt’s premier integrated Red Sea town spanning 36.9M m² with turquoise lagoons, Abu Tig Marina, international schools, hospital, and high-yield year-round residences.',
    masterPlanNotes: [
      '36.9M m² (9,000+ feddans) established Red Sea town 25 minutes north of Hurghada Airport',
      '10 km of shoreline, 18 hotels, Abu Tig & New Marina & year-round expat community',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Lagoon Apartment (2BR)', area: '110 – 135 m²', layout: '2 BR · Lagoon Deck · Turnkey', startingEGP: 17_800_000 },
      { title: 'Waterfront Villa (3BR)', area: '215 – 280 m²', layout: '3 BR · Private Lagoon Mooring', startingEGP: 39_500_000 },
    ],
    finishingSpecs: [
      { category: 'Turnkey Spec', detail: 'Signature Nubian-contemporary architecture delivered fully finished with A/Cs' },
      { category: 'Rental Demand', detail: 'Year-round European & Cairo short-term rental occupancy' },
    ],
    units: [
      { unitNo: 'EG-K204', projectId: 'el-gouna-orascom', building: 'Kamaran Lagoon', unitType: '2-Bedroom Lagoon Chalet', bedrooms: 2, floor: 'Ground Floor', buaSqm: 118, gardenOrRoofSqm: 45, priceEGP: 18_400_000, status: 'Available', delivery: 'Q2 2028', downPaymentPct: 15, installmentYears: 5, view: 'Swimmable Lagoon' },
    ],
  },
  {
    id: 'noor-tmg',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'Cairo',
    area: 'Capital Gardens',
    name: 'Noor City',
    developer: 'Talaat Moustafa Group',
    developerFounded: 'Founded 1970 · Egypt’s Largest Listed Developer',
    developerBio:
      'Talaat Moustafa Group (TMG) is Egypt’s leading community developer with over 50 years of landmark city-building including Al Rehab, Madinaty, Noor City, and SouthMed, trusted by hundreds of thousands of residents.',
    landArea: '5,000 Feddans',
    location: 'Capital Gardens, East Cairo',
    region: 'New Cairo',
    badge: '5,000 Feddans · Smart Green City',
    accent: '#2D6A5E',
    heroImage: '/assets/hero-noor.jpg',
    description:
      '5,000-feddan master-planned smart green city by TMG featuring ultra-long payment horizons, international schools, Open Air Malls, and expansive botanical parks.',
    masterPlanNotes: [
      '5,000 feddans directly on Cairo–Suez Road facing the New Administrative Capital',
      'Master-planned by SWA & Sasaki with smart infrastructure & zero-carbon mobility',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Smart Residence (2BR)', area: '108 – 130 m²', layout: '2 BR · Park View · Fully Finished', startingEGP: 7_900_000 },
      { title: 'Family Residence (3BR)', area: '148 – 185 m²', layout: '3 BR · Wide Garden View', startingEGP: 11_400_000 },
    ],
    finishingSpecs: [
      { category: 'Smart Delivery', detail: 'Turnkey finishing with smart home fiber & centralized maintenance' },
      { category: 'Payment Flexibility', detail: 'Industry-leading low down payment & extended installment plans' },
    ],
    units: [
      { unitNo: 'NR-B412', projectId: 'noor-tmg', building: 'Zone 1 Park View', unitType: '3-Bedroom Smart Apartment', bedrooms: 3, floor: '4th Floor', buaSqm: 156, gardenOrRoofSqm: 0, priceEGP: 11_800_000, status: 'Available', delivery: 'Q4 2028', downPaymentPct: 5, installmentYears: 10, view: 'Central Park' },
    ],
  },
  {
    id: 'il-monte-galala-tatweer',
    propertyTypes: ['Residential'],
    country: 'Egypt',
    city: 'Ain Sokhna',
    area: 'Galala Mountain',
    name: 'Il Monte Galala',
    developer: 'Tatweer Misr',
    developerFounded: 'Founded 2014 · Award-Winning Innovator',
    developerBio:
      'Tatweer Misr is an award-winning Egyptian developer recognized globally for architectural innovation, pioneering the world’s first mountain-top Crystal Lagoons at Il Monte Galala alongside Fouka Bay and Bloomfields.',
    landArea: '530 Feddans (2.24M m²)',
    location: 'Galala Mountain, Ain Sokhna',
    region: 'Red Sea',
    badge: '530 Feddans · Mountain-to-Sea Resort',
    accent: '#1B2A38',
    heroImage: '/assets/hero-il-monte-galala.jpg',
    description:
      'Award-winning 530-feddan terraced coastal destination carved into the Galala Mountains with Crystal Lagoons perched above the Red Sea, just 75 minutes from New Cairo.',
    masterPlanNotes: [
      '530 feddans (2.24M m²) 75 minutes from New Cairo via Galala Plateau Highway',
      'World’s first mountain-top Crystal Lagoons + 1.4 km private sandy Red Sea beach',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'Lagoon Loft (2BR)', area: '105 – 128 m²', layout: '2 BR · Elevated Sea & Lagoon View', startingEGP: 10_600_000 },
      { title: 'Cliffside Villa (3BR)', area: '220 – 265 m²', layout: '3 BR · Panoramic Red Sea Deck', startingEGP: 25_400_000 },
    ],
    finishingSpecs: [
      { category: 'Finishing', detail: 'Fully finished coastal lofts & villas with natural stone facades' },
      { category: 'Amenities', detail: 'Crystal Lagoons, marina, adventure park & boutique hotels' },
    ],
    units: [
      { unitNo: 'MG-P308', projectId: 'il-monte-galala-tatweer', building: 'Phia Seafront', unitType: '2-Bedroom Sea View Chalet', bedrooms: 2, floor: '2nd Floor', buaSqm: 116, gardenOrRoofSqm: 0, priceEGP: 11_200_000, status: 'Available', delivery: 'Q3 2027', downPaymentPct: 10, installmentYears: 8, view: 'Red Sea & Lagoon' },
    ],
  },
];


// ---- Listing helpers for project-grid filters (derived from each project's unit types) ----
export type JarUnitCategory =
  | 'Apartment'
  | 'Studio'
  | 'Chalet'
  | 'Townhouse'
  | 'Twin House'
  | 'Villa'
  | 'Penthouse'
  | 'Loft';

export const JAR_UNIT_CATEGORIES: JarUnitCategory[] = [
  'Apartment',
  'Studio',
  'Chalet',
  'Townhouse',
  'Twin House',
  'Villa',
  'Penthouse',
  'Loft',
];

export function unitCategoryOf(title: string): JarUnitCategory {
  const t = title.toLowerCase();
  if (t.includes('studio')) return 'Studio';
  if (t.includes('penthouse')) return 'Penthouse';
  if (t.includes('twin')) return 'Twin House';
  if (t.includes('townhouse')) return 'Townhouse';
  if (t.includes('chalet')) return 'Chalet';
  if (t.includes('loft')) return 'Loft';
  if (t.includes('villa')) return 'Villa';
  return 'Apartment';
}

export function bedroomsOf(title: string): number {
  const t = title.toLowerCase();
  if (t.includes('studio')) return 0;
  const m = t.match(/\((\d+)\s*br\)/) || t.match(/(\d+)[\s-]*bedroom/);
  return m ? Number(m[1]) : 0;
}

/** Parses "118 – 145 m²" into [118, 145]. */
export function areaRangeOf(area: string): [number, number] {
  const nums = (area.match(/\d+/g) || []).map(Number);
  if (nums.length === 0) return [0, 0];
  return [nums[0], nums[nums.length - 1]];
}
