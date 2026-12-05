export type KaosOnlyId = 'kaos-basic' | 'kaos-reguler' | 'kaos-premium' | 'kaos-oversize';
export type ColorId = 'white' | 'black' | 'navy' | 'misty' | 'cream' | 'sage';
export type GarmentSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';
export type DesignPosition = 'center' | 'pocket' | 'back';
export type PriceRangeId = 'all' | 'hemat' | 'premium';

export interface KaosOption {
  id: KaosOnlyId;
  name: string;
  material: string;
  cutStyle: 'regular' | 'oversize';
  price: number;
  initialStock: number;
}

export interface PriceRangeOption {
  id: PriceRangeId;
  label: string;
  rangeText: string;
  min: number;
  max: number;
}

export interface ColorOption {
  id: ColorId;
  name: string;
  hex: string;
  stroke: string;
  isDark: boolean;
}

export interface PresetDesignOption {
  id: string;
  name: string;
  category: 'Streetwear' | 'Surakarta' | 'Kampus' | 'Ilustrasi' | 'Minimalis';
  price: number;
  svg: string;
}

export const CUSTOM_DESIGN_PRINT_PRICE = 35000;
export const KAOS_BASE_PRICE_APP2 = 50000;
export const BYO_SHIRT_SURCHARGE = 10000;
export const APPAREL_SIZES: GarmentSize[] = ['S', 'M', 'L', 'XL', 'XXL'];

export const KAOS_ONLY_CATALOG: KaosOption[] = [
  {
    id: 'kaos-basic',
    name: 'Kaos Basic 30s',
    material: 'Cotton Combed 30s · 150 GSM',
    cutStyle: 'regular',
    price: 50000,
    initialStock: 20,
  },
  {
    id: 'kaos-reguler',
    name: 'Kaos Reguler 24s',
    material: 'Cotton Combed 24s · 180 GSM',
    cutStyle: 'regular',
    price: 60000,
    initialStock: 16,
  },
  {
    id: 'kaos-premium',
    name: 'Kaos Premium 20s',
    material: 'Combed 20s · 215 GSM',
    cutStyle: 'regular',
    price: 75000,
    initialStock: 14,
  },
  {
    id: 'kaos-oversize',
    name: 'Kaos Oversize Boxy',
    material: 'Heavy Cotton 16s · 245 GSM',
    cutStyle: 'oversize',
    price: 90000,
    initialStock: 10,
  },
];

export const PRICE_RANGES: PriceRangeOption[] = [
  {
    id: 'all',
    label: 'Semua Harga',
    rangeText: 'Rp 50.000 – Rp 90.000',
    min: 0,
    max: 999999,
  },
  {
    id: 'hemat',
    label: 'Rp 50rb – Rp 60rb',
    rangeText: 'Rp 50.000 – Rp 60.000',
    min: 50000,
    max: 60000,
  },
  {
    id: 'premium',
    label: 'Rp 75rb – Rp 90rb',
    rangeText: 'Rp 75.000 – Rp 90.000',
    min: 75000,
    max: 90000,
  },
];

export const COLORS: ColorOption[] = [
  { id: 'white', name: 'Putih Kapas', hex: '#FFFFFF', stroke: '#D4D4D8', isDark: false },
  { id: 'black', name: 'Hitam Pekat', hex: '#18181B', stroke: '#09090B', isDark: true },
  { id: 'navy', name: 'Biru Dongker', hex: '#172554', stroke: '#0F172A', isDark: true },
  { id: 'misty', name: 'Abu Misty', hex: '#94A3B8', stroke: '#64748B', isDark: false },
  { id: 'cream', name: 'Krem Gading', hex: '#EFE9DB', stroke: '#CFC6B2', isDark: false },
  { id: 'sage', name: 'Hijau Sage', hex: '#6F8674', stroke: '#4B5E4F', isDark: true },
];

export const PRESET_DESIGNS: PresetDesignOption[] = [
  {
    id: 'naga-kosmik',
    name: 'Naga Kosmik',
    category: 'Streetwear',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="50" fill="#0F172A" stroke="#38BDF8" stroke-width="3"/>
      <path d="M30 82 C26 52, 48 26, 78 32 C94 36, 94 56, 76 60 C60 64, 52 52, 66 44" fill="none" stroke="#F97316" stroke-width="7" stroke-linecap="round"/>
      <path d="M38 88 C52 72, 76 74, 92 64" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="76" cy="36" r="4" fill="#FACC15"/>
      <polygon points="28,44 38,34 42,48" fill="#EC4899"/>
    </svg>`,
  },
  {
    id: 'surakarta-1745',
    name: 'Surakarta 1745',
    category: 'Surakarta',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="16" width="96" height="88" rx="12" fill="#18181B" stroke="#D97706" stroke-width="3"/>
      <path d="M26 78 L42 52 L60 36 L78 52 L94 78 Z" fill="#D97706"/>
      <rect x="26" y="78" width="68" height="8" fill="#F5F0E6"/>
      <text x="60" y="30" font-family="sans-serif" font-size="9" font-weight="700" fill="#FDE68A" text-anchor="middle">SURAKARTA</text>
      <text x="60" y="97" font-family="sans-serif" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle">SOLO · 1745</text>
    </svg>`,
  },
  {
    id: 'kawung-modern',
    name: 'Kawung Solo',
    category: 'Surakarta',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="92" height="92" rx="14" fill="#451A03"/>
      <ellipse cx="42" cy="42" rx="18" ry="10" transform="rotate(45 42 42)" fill="#F59E0B"/>
      <ellipse cx="78" cy="42" rx="18" ry="10" transform="rotate(-45 78 42)" fill="#F59E0B"/>
      <ellipse cx="42" cy="78" rx="18" ry="10" transform="rotate(-45 42 78)" fill="#F59E0B"/>
      <ellipse cx="78" cy="78" rx="18" ry="10" transform="rotate(45 78 78)" fill="#F59E0B"/>
      <circle cx="60" cy="60" r="9" fill="#FEF3C7"/>
    </svg>`,
  },
  {
    id: 'bengawan-senja',
    name: 'Bengawan Senja',
    category: 'Surakarta',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="96" height="96" rx="16" fill="#FFF7ED" stroke="#18181B" stroke-width="3"/>
      <circle cx="60" cy="48" r="22" fill="#EA580C"/>
      <path d="M18 76 Q40 66 60 76 T102 76" fill="none" stroke="#1D4ED8" stroke-width="5" stroke-linecap="round"/>
      <path d="M18 90 Q40 80 60 90 T102 90" fill="none" stroke="#1E3A8A" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'campus-26',
    name: 'Campus Club 26',
    category: 'Kampus',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="20" width="100" height="80" rx="10" fill="#1E3A8A"/>
      <rect x="18" y="28" width="84" height="22" rx="4" fill="#FACC15"/>
      <text x="60" y="43" font-family="sans-serif" font-size="11" font-weight="800" fill="#18181B" text-anchor="middle">CAMPUS CREW</text>
      <text x="60" y="82" font-family="sans-serif" font-size="24" font-weight="800" fill="#FFFFFF" text-anchor="middle">2026</text>
    </svg>`,
  },
  {
    id: 'panitia-event',
    name: 'Crew & Panitia',
    category: 'Kampus',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="18" width="96" height="84" rx="8" fill="#18181B"/>
      <line x1="22" y1="36" x2="98" y2="36" stroke="#38BDF8" stroke-width="4"/>
      <text x="60" y="65" font-family="sans-serif" font-size="20" font-weight="800" fill="#FFFFFF" text-anchor="middle">CREW</text>
      <text x="60" y="84" font-family="sans-serif" font-size="10" font-weight="700" fill="#38BDF8" text-anchor="middle">ON DUTY · 5 MIN</text>
    </svg>`,
  },
  {
    id: 'nusantara',
    name: 'Puncak Nusantara',
    category: 'Ilustrasi',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="10" width="100" height="100" rx="14" fill="#18181B"/>
      <circle cx="80" cy="36" r="13" fill="#F59E0B"/>
      <polygon points="18,92 48,42 78,92" fill="#10B981"/>
      <polygon points="46,92 72,54 102,92" fill="#059669"/>
      <rect x="18" y="96" width="84" height="4" rx="2" fill="#F4F4F5"/>
    </svg>`,
  },
  {
    id: 'orbit',
    name: 'Orbit Kota',
    category: 'Streetwear',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="46" fill="#1D4ED8"/>
      <circle cx="60" cy="60" r="18" fill="#FDE047"/>
      <ellipse cx="60" cy="60" rx="44" ry="14" fill="none" stroke="#FFFFFF" stroke-width="4" transform="rotate(-24 60 60)"/>
      <circle cx="94" cy="40" r="5" fill="#FFFFFF"/>
      <circle cx="28" cy="78" r="3.5" fill="#93C5FD"/>
    </svg>`,
  },
  {
    id: 'kopi',
    name: 'Seduh Pagi',
    category: 'Kampus',
    price: 20000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="96" height="96" rx="12" fill="#F5F0E6" stroke="#18181B" stroke-width="4"/>
      <path d="M36 48 H76 V74 C76 83 68 89 56 89 C44 89 36 83 36 74 Z" fill="#78350F"/>
      <path d="M76 54 H84 C89 54 91 58 91 63 C91 68 89 72 84 72 H76" fill="none" stroke="#78350F" stroke-width="4"/>
      <path d="M46 38 C46 32 51 32 51 26 M58 38 C58 32 63 32 63 26 M70 38 C70 32 75 32 75 26" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'ombak',
    name: 'Gelombang Laut',
    category: 'Ilustrasi',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="48" fill="#0F172A"/>
      <circle cx="82" cy="36" r="10" fill="#EF4444"/>
      <path d="M16 74 C28 54, 48 54, 60 72 C72 88, 92 84, 104 66 L104 94 C88 106, 32 106, 16 94 Z" fill="#38BDF8"/>
      <path d="M22 66 C34 50, 50 52, 62 68" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  },
  {
    id: 'bauhaus',
    name: 'Geometri Modern',
    category: 'Minimalis',
    price: 20000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="44" height="44" fill="#DC2626"/>
      <circle cx="84" cy="36" r="22" fill="#FACC15"/>
      <polygon points="14,106 58,62 58,106" fill="#2563EB"/>
      <rect x="64" y="64" width="42" height="42" rx="21" fill="#18181B"/>
    </svg>`,
  },
  {
    id: 'sketsa',
    name: 'Garis Harmoni',
    category: 'Minimalis',
    price: 20000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="92" height="92" rx="46" fill="#F4F4F5" stroke="#18181B" stroke-width="3.5"/>
      <path d="M34 72 C46 38, 74 38, 86 72" fill="none" stroke="#1D4ED8" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 82 C52 56, 68 56, 80 82" fill="none" stroke="#18181B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="60" cy="36" r="6" fill="#EF4444"/>
    </svg>`,
  },
  {
    id: 'kompas',
    name: 'Arah Utara',
    category: 'Minimalis',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="46" fill="#FFFFFF" stroke="#18181B" stroke-width="4"/>
      <polygon points="60,20 72,60 60,52 48,60" fill="#DC2626"/>
      <polygon points="60,100 72,60 60,68 48,60" fill="#18181B"/>
      <circle cx="60" cy="60" r="5" fill="#FFFFFF" stroke="#18181B" stroke-width="2"/>
    </svg>`,
  },
  {
    id: 'kaset',
    name: 'Pita Retro 90',
    category: 'Streetwear',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="28" width="96" height="64" rx="10" fill="#18181B"/>
      <rect x="22" y="38" width="76" height="24" rx="4" fill="#FACC15"/>
      <circle cx="42" cy="50" r="6" fill="#18181B"/>
      <circle cx="78" cy="50" r="6" fill="#18181B"/>
      <rect x="34" y="72" width="52" height="10" rx="3" fill="#3F3F46"/>
    </svg>`,
  },
  {
    id: 'botani',
    name: 'Daun Tropis',
    category: 'Ilustrasi',
    price: 20000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="92" height="92" rx="14" fill="#ECFDF5" stroke="#065F46" stroke-width="3"/>
      <path d="M60 96 C60 60, 32 48, 34 26 C58 26, 62 52, 60 96 Z" fill="#059669"/>
      <path d="M60 96 C60 64, 88 52, 86 32 C64 32, 58 56, 60 96 Z" fill="#10B981"/>
    </svg>`,
  },
  {
    id: 'piksel',
    name: 'Piksel Arkade',
    category: 'Streetwear',
    price: 25000,
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="92" height="92" rx="12" fill="#0F172A"/>
      <rect x="30" y="42" width="12" height="12" fill="#38BDF8"/>
      <rect x="78" y="42" width="12" height="12" fill="#38BDF8"/>
      <rect x="42" y="54" width="36" height="12" fill="#38BDF8"/>
      <rect x="30" y="66" width="60" height="12" fill="#2563EB"/>
      <rect x="42" y="54" width="10" height="10" fill="#0F172A"/>
      <rect x="68" y="54" width="10" height="10" fill="#0F172A"/>
    </svg>`,
  },
];
