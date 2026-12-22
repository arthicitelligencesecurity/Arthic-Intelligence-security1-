export type PageRoute = 'home' | 'services' | 'sites' | 'careers' | 'contact';

export const COMPANY = {
  shortName: 'Arthic Intelligence Security',
  legalName: 'Arthic Intelligence Security & Labour Sourcing (OPC) Pvt. Ltd.',
  marqueeText: 'Welcome to Arthic Intelligence Security',
  logoUrl: 'https://i.ibb.co/wFv2B5ry/images.jpg',
  since: '2018',
  incorporated: 'August 6, 2019',
  roc: 'ROC Kolkata',
  gst: '19AASCA5919M1ZU',
  cin: 'U52601WB2019OPC233303',
  email: 'arthicintelligencesecurity@gmail.com',
  address: 'F-16, School Road, P.O. Sodepur, Kolkata, North 24 Parganas, West Bengal – 700110',
  mapQuery: 'F-16, School Road, Sodepur, Kolkata, West Bengal 700110',
  formspreeEndpoint: 'https://formspree.io/f/xwlbrdey',
  tagline:
    'Security service provider specializing in guard services for residential, corporate, and commercial needs.',
  summary:
    'Since 2018, Arthic Intelligence Security & Labour Sourcing (OPC) Pvt. Ltd. has supplied uniformed security guards, warehouse labour, facility helpers, and housekeeping staff across residential complexes, quick-commerce hubs, offices, and manufacturing units in Kolkata and North 24 Parganas.',
  contacts: {
    hr: {
      role: 'Human Resources (Hiring & Interviews)',
      name: "Sreeja Ma'am",
      phone: '8910835709',
    },
    md: {
      role: 'Managing Director (Contracts & Operations)',
      name: 'Pravat Chakraborty',
      phone: '6291831385',
    },
  },
} as const;

export const IMAGES = {
  heroCommand: '/src/assets/images/hero_security_command_1797910301322.jpg',
  securityGuard: '/src/assets/images/service_security_guard_1797910301062.jpg',
  warehouseLabour: '/src/assets/images/service_warehouse_labour_1797910301115.jpg',
  facilityHelpers: '/src/assets/images/service_facility_helpers_1797910300750.jpg',
  housekeeping: '/src/assets/images/service_housekeeping_1797910302057.jpg',
  careersTeam: '/src/assets/images/careers_guard_team_1797910303580.jpg',
  bgHome: '/src/assets/images/bg_home_editorial_1797910636057.jpg',
  bgServices: '/src/assets/images/bg_services_arch_1797910639023.jpg',
  bgSites: '/src/assets/images/bg_sites_aerial_1797910638024.jpg',
  bgCareers: '/src/assets/images/bg_careers_light_1797910637469.jpg',
  bgContact: '/src/assets/images/bg_contact_office_1797910639797.jpg',
} as const;

export type ServiceCategory = 'all' | 'security' | 'workforce' | 'facility';

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  coverage: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'security-guards',
    number: '01',
    category: 'security',
    categoryLabel: 'Security Personnel',
    title: 'Security Guards',
    description:
      'Disciplined, uniformed guards deployed for gate access control, visitor logging, perimeter patrols, and night-shift vigilance across residential societies, corporate towers, and retail premises.',
    image: IMAGES.securityGuard,
    imageAlt: 'Uniformed security guard stationed at a corporate office access gate',
    coverage: [
      'Residential housing complexes & gated societies',
      'Corporate offices, banks & commercial buildings',
      'Entry/exit register & vehicle movement control',
      'Day & night rotational shifts with supervisor checks',
    ],
  },
  {
    id: 'warehouse-labour',
    number: '02',
    category: 'workforce',
    categoryLabel: 'Workforce Sourcing',
    title: 'Warehouse & Industrial Labour',
    description:
      'Dependable shift manpower for high-volume quick-commerce fulfillment hubs, dark stores, godowns, and industrial manufacturing floors with flexible headcount scaling.',
    image: IMAGES.warehouseLabour,
    imageAlt: 'Warehouse labour team organizing palletized inventory inside a fulfillment hub',
    coverage: [
      'Picking, packing, sorting & dispatch operations',
      'Loading, unloading & material movement teams',
      'Factory floor & production line assistance',
      'Scalable multi-shift staffing for peak demand',
    ],
  },
  {
    id: 'facility-helpers',
    number: '03',
    category: 'facility',
    categoryLabel: 'Facility Support',
    title: 'Office & Facility Helpers',
    description:
      'Courteous support staff who handle internal logistics, pantry service, supply movement, and daily operational assistance across offices, clinics, and commercial units.',
    image: IMAGES.facilityHelpers,
    imageAlt: 'Two uniformed facility support helpers moving office supply cartons across an atrium',
    coverage: [
      'Office runners & dispatch coordination helpers',
      'Pantry attendants & conference room upkeep',
      'Store room & inventory handling assistants',
      'General multi-tasking commercial utility staff',
    ],
  },
  {
    id: 'housekeeping',
    number: '04',
    category: 'facility',
    categoryLabel: 'Facility Support',
    title: 'Housekeeping & Maintenance Staff',
    description:
      'Trained housekeeping personnel maintaining clean lobbies, corridors, washrooms, and common residential or corporate areas with disciplined daily schedules.',
    image: IMAGES.housekeeping,
    imageAlt: 'Housekeeping staff polishing glass lobby railings in a commercial building',
    coverage: [
      'Daily lobby, glass facade & floor maintenance',
      'Residential common area & staircase upkeep',
      'Sanitation and hygiene checklists per shift',
      'Dedicated supervisor oversight for large premises',
    ],
  },
];

export interface ClientSite {
  id: string;
  name: string;
  sector: string;
  location: string;
  image: string;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  scope: string;
  description: string;
}

export const CLIENT_SITES: ClientSite[] = [
  {
    id: 'oms-skylark',
    name: "Om's Skylark",
    sector: 'Residential Complex',
    location: 'Paikpara, Dum Dum, Kolkata',
    image: 'https://i.ibb.co/Dg88ch7X/cf61caa3b405932.jpg',
    imageAlt: "Om's Skylark residential complex in Paikpara, Dum Dum, Kolkata",
    imageFit: 'cover',
    scope: 'Gate Security & Access Management',
    description:
      'Round-the-clock residential security guard coverage managing main gate entry, visitor verification, vehicle movement, and resident safety.',
  },
  {
    id: 'zepto-warehouse',
    name: 'Zepto Warehouse',
    sector: 'Quick-Commerce Logistics',
    location: 'Kalindi, Birati, Uttarpara & nearby hubs',
    image: 'https://i.ibb.co/whdwzWtz/vip-clothing-partners-with-zepto-to-expand-digital-presence.avif',
    imageAlt: 'Zepto quick-commerce warehouse hub',
    imageFit: 'cover',
    scope: 'Hub Security & Workforce Operations',
    description:
      'Multi-location fulfillment hub support covering premises security, shift access checks, and warehouse manpower across North Kolkata and Hooghly corridors.',
  },
  {
    id: 'blinkit-warehouse',
    name: 'Blinkit Warehouse',
    sector: 'Quick-Commerce Logistics',
    location: 'Greater Kolkata Logistics Hubs',
    image: 'https://i.ibb.co/sp8HqP61/images-1.jpg',
    imageAlt: 'Blinkit warehouse facility in Kolkata',
    imageFit: 'cover',
    scope: 'Warehouse Security & Loading Oversight',
    description:
      'Continuous shift security and dispatch support helping keep rapid-turnaround inventory operations organized and protected.',
  },
  {
    id: 'plastofab',
    name: 'Plastofab',
    sector: 'Industrial Manufacturing',
    location: 'Sodepur, North 24 Parganas',
    image: 'https://i.ibb.co/SC7b52D/images.png',
    imageAlt: 'Plastofab facility logo in Sodepur',
    imageFit: 'contain',
    scope: 'Factory Gate Security & Shift Support',
    description:
      'Industrial unit security coverage at Sodepur overseeing worker entry logs, material dispatch checks, and perimeter safety.',
  },
];

export const CAREER_OPENING = {
  role: 'Security Guard',
  location: 'Kolkata, West Bengal',
  salary: 'Rs. 11,000 – Rs. 18,000 / month',
  salaryNote: 'Depends on Experience',
  age: '18 – 55 years',
  qualification: '10th Passed',
  dutyHours: '12 hrs duty',
  joining: 'Instant Joining & Interview',
  selectionRate: '98% Selection Rate',
  highlights: [
    'Fixed monthly salary with timely bank transfer',
    '12 hrs duty schedule with structured shift handovers',
    'Duty placements across residential, warehouse, and corporate sites',
    'Day and night shift options near Kolkata & North 24 Parganas',
    'Uniform guidance and on-site supervisor support from day one',
    'Direct walk-in interview coordination through HR',
  ],
} as const;

export const NAV_ITEMS: { id: PageRoute; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/index.html' },
  { id: 'services', label: 'Services', href: '/services.html' },
  { id: 'sites', label: 'Sites', href: '/sites.html' },
  { id: 'careers', label: 'Careers', href: '/careers.html' },
  { id: 'contact', label: 'Contact Us', href: '/contact.html' },
];
