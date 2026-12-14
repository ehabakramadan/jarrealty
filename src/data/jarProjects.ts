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

export interface JarProject {
  id: string;
  name: string;
  developer: string;
  location: string;
  region: 'Red Sea' | 'North Coast' | 'New Cairo' | 'West Cairo' | 'Dubai (UAE)';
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
    name: 'Veranda Sahl Hasheesh',
    developer: 'Selena Development',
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
    name: 'Marassi & Soul North Coast',
    developer: 'Emaar Misr',
    location: 'Sidi Abdel Rahman, North Coast',
    region: 'North Coast',
    badge: 'Premier Mediterranean Marina & Beach',
    accent: '#1B5E85',
    heroImage: '/assets/hero-marassi.jpg',
    description:
      'Egypt’s benchmark Mediterranean destination with an international yacht marina, 9 boutique hotels, golf course, and crystal-white Sidi Abdel Rahman beaches.',
    masterPlanNotes: [
      '6.5M m² integrated coastal masterplan with 5 beaches & 23 residential villages',
      'International Yacht Marina, Marassi Promenade & 18-hole championship golf',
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
      { unitNo: 'SL-B019', projectId: 'marassi-north-coast', building: 'Soul Beachfront', unitType: '3-Bedroom Townhouse', bedrooms: 3, floor: 'G + 1 + Roof', buaSqm: 224, gardenOrRoofSqm: 95, priceEGP: 38_900_000, status: 'Available', delivery: 'Q4 2028', downPaymentPct: 10, installmentYears: 8, view: 'Lagoon & Sea' },
    ],
  },
  {
    id: 'o-west-orascom',
    name: 'O West',
    developer: 'Orascom Development',
    location: '6th of October, West Cairo',
    region: 'West Cairo',
    badge: 'Integrated Town · 1,000 Feddans',
    accent: '#B57B44',
    heroImage: '/assets/hero-owest.jpg',
    description:
      'Self-sufficient hillside town in West Cairo combining international schools, O West Sports Club, business district, and curated residential neighborhoods.',
    masterPlanNotes: [
      '1,000-feddan master-planned town on Wahat Road, minutes from Mall of Egypt',
      'O West Club (38 feddans) + 4 international schools + medical district',
      'Pedestrian-first green spines connecting every neighborhood cluster',
    ],
    floorPlanTypes: [
      { title: 'Hillside Apartment (2BR)', area: '124 – 148 m²', layout: '2 BR · 2 Bath · Open Kitchen', startingEGP: 9_800_000 },
      { title: 'Duplex Garden Loft (3BR)', area: '195 – 230 m²', layout: '3 BR · Double-Height Living · Garden', startingEGP: 16_500_000 },
      { title: 'Clubside Standalone Villa', area: '285 – 350 m²', layout: '4 BR · Nanny Room · Private Pool Plot', startingEGP: 31_000_000 },
    ],
    finishingSpecs: [
      { category: 'Delivery Spec', detail: 'Core & shell or fully finished contemporary packages' },
      { category: 'Facades', detail: 'Warm sandstone & architectural concrete contemporary elevations' },
      { category: 'Infrastructure', detail: 'Underground parking, solar street lighting & triple-play fiber' },
    ],
    units: [
      { unitNo: 'OW-H305', projectId: 'o-west-orascom', building: 'Hillside Cluster 3', unitType: '2-Bedroom Apartment', bedrooms: 2, floor: '3rd Floor', buaSqm: 136, gardenOrRoofSqm: 0, priceEGP: 10_400_000, status: 'Available', delivery: 'Q2 2028', downPaymentPct: 10, installmentYears: 8, view: 'Central Park' },
      { unitNo: 'OW-V044', projectId: 'o-west-orascom', building: 'Qemet Villas', unitType: '4-Bedroom Villa', bedrooms: 4, floor: 'G + 1 + Roof', buaSqm: 310, gardenOrRoofSqm: 180, priceEGP: 32_500_000, status: 'Available', delivery: 'Q4 2028', downPaymentPct: 10, installmentYears: 8, view: 'Club & Lake' },
    ],
  },
  {
    id: 'zed-east-ora',
    name: 'ZED East',
    developer: 'Ora Developers',
    location: 'New Cairo, Fifth Settlement',
    region: 'New Cairo',
    badge: '400-Feddan Park & Sports Community',
    accent: '#2D6A5E',
    heroImage: '/assets/hero-zed.jpg',
    description:
      'Signature New Cairo master community centered around a 200-feddan landscaped park, ZED Sports Club, and fully finished residences with kitchen cabinets & A/Cs.',
    masterPlanNotes: [
      'Direct access to Middle Ring Road & South 90th Street, New Cairo',
      'Over 50% dedicated to green parks, running tracks & sports facilities',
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
    id: 'badya-palm-hills',
    name: 'Badya',
    developer: 'Palm Hills Developments',
    location: 'Creative City, 6th of October',
    region: 'West Cairo',
    badge: '3,000-Feddan Sustainable Smart City',
    accent: '#8F5B30',
    heroImage: '/assets/hero-owest.jpg',
    description:
      'Flagship West Cairo smart city designed around 6 walkable districts, international universities, Palm Hills Sports Club, and panoramic green spines.',
    masterPlanNotes: [
      'Direct connectivity to New Sphinx International Airport & Oasis Road',
      '15-minute walkable districts with international schools & retail boulevards',
      'Indicative showcase terms — live developer inventory syncing soon',
    ],
    floorPlanTypes: [
      { title: 'District Apartment (2BR)', area: '122 – 145 m²', layout: '2 BR · Garden or Park Terrace', startingEGP: 9_800_000 },
      { title: 'Standalone Villa (4BR)', area: '265 – 320 m²', layout: '4 BR · Private Garden · Maid Room', startingEGP: 28_500_000 },
    ],
    finishingSpecs: [
      { category: 'Delivery Spec', detail: 'Core & shell or turnkey contemporary finishing packages' },
      { category: 'Smart City', detail: 'AI security, solar integration & fiber-optic infrastructure' },
    ],
    units: [
      { unitNo: 'BD-P108', projectId: 'badya-palm-hills', building: 'Phase 3 District B', unitType: '2-Bedroom Park View', bedrooms: 2, floor: '1st Floor', buaSqm: 132, gardenOrRoofSqm: 0, priceEGP: 10_200_000, status: 'Available', delivery: 'Q4 2028', downPaymentPct: 10, installmentYears: 8, view: 'Green Spine' },
    ],
  },
  {
    id: 'villette-sodic',
    name: 'Villette & SODIC East',
    developer: 'SODIC',
    location: 'Golden Square, New Cairo',
    region: 'New Cairo',
    badge: 'Golden Square Flagship Community',
    accent: '#1B2A38',
    heroImage: '/assets/hero-zed.jpg',
    description:
      'Signature SODIC Golden Square enclave featuring Sky Condos, Club S sports hub, pocket parks, and architectural townhouses along Road 90.',
    masterPlanNotes: [
      'Prime Golden Square address minutes from AUC & South 90th Street',
      'Four themed pocket parks & 30-feddan Club S sports club',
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
    name: 'SwanLake Residences',
    developer: 'Hassan Allam Properties',
    location: 'First Settlement, New Cairo',
    region: 'New Cairo',
    badge: 'Ultra-Luxury Gated Residences',
    accent: '#9E6435',
    heroImage: '/assets/hero-zed.jpg',
    description:
      'Iconic Hassan Allam New Cairo sanctuary spanning 454 feddans with boutique neighborhoods, private lakes, and signature contemporary architecture.',
    masterPlanNotes: [
      'Direct frontage on Suez Road & Ring Road in First Settlement',
      'Low-density boutique neighborhoods with private lakes & clubhouses',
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
    name: 'Mountain View Ras El Hekma',
    developer: 'Mountain View',
    location: 'Km 200, Ras El Hekma, North Coast',
    region: 'North Coast',
    badge: 'Greek-Inspired Mediterranean Resort',
    accent: '#0E8FA8',
    heroImage: '/assets/hero-marassi.jpg',
    description:
      'Whitewashed Greek-island coastal sanctuary on Ras El Hekma Bay featuring turquoise crystal lagoons, private beachfront, and summer hospitality.',
    masterPlanNotes: [
      'Prime Km 200 Ras El Hekma Bay with 800m+ sandy Mediterranean beachfront',
      '19 swimming lagoons, Greek promenade & year-round serviced residences',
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
];
