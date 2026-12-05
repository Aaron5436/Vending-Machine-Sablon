import {
  BYO_SHIRT_SURCHARGE,
  COLORS,
  CUSTOM_DESIGN_PRINT_PRICE,
  KAOS_BASE_PRICE_APP2,
  KAOS_ONLY_CATALOG,
  PRESET_DESIGNS,
  PRICE_RANGES,
  type ColorId,
  type DesignPosition,
  type GarmentSize,
  type KaosOnlyId,
  type KaosOption,
  type PriceRangeId,
} from '../data/catalog';

export type DesignSource = 'preset' | 'custom';

export interface CustomDesignPayload {
  imageData: string;
  fileName: string;
  title: string;
  uploadedAt: number;
}

export interface KaosOnlyOrderConfig {
  kaosId: KaosOnlyId;
  colorId: ColorId;
  size: GarmentSize;
  quantity: number;
}

export interface CustomDesignOrderConfig {
  colorId: ColorId;
  size: GarmentSize;
  useOwnShirt: boolean;
  designSource: DesignSource;
  presetId: string;
  customDesign: CustomDesignPayload | null;
  designPos: DesignPosition;
  designScale: number;
}

export interface OrderSummary {
  garmentName: string;
  colorName: string;
  effectiveSize: GarmentSize;
  garmentPrice: number;
  designLabel: string;
  designPrice: number;
  placementLabel: string;
  quantity: number;
  useOwnShirt: boolean;
  total: number;
}

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/svg+xml',
  'image/webp',
];

export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function formatRupiah(amount: number): string {
  return 'Rp ' + new Intl.NumberFormat('id-ID').format(Math.max(0, Math.round(amount)));
}

export function clampDesignScale(scale: number): number {
  if (!Number.isFinite(scale)) return 100;
  return Math.min(130, Math.max(60, Math.round(scale)));
}

export function getPlacementLabel(pos: DesignPosition): string {
  if (pos === 'pocket') return 'Dada Kiri';
  if (pos === 'back') return 'Punggung';
  return 'Tengah Dada';
}

export function filterKaosByPriceRange(rangeId: PriceRangeId): KaosOption[] {
  const range = PRICE_RANGES.find((r) => r.id === rangeId) ?? PRICE_RANGES[0];
  return KAOS_ONLY_CATALOG.filter((item) => item.price >= range.min && item.price <= range.max);
}

export function calculateKaosOnlySummary(config: KaosOnlyOrderConfig): OrderSummary {
  const kaos = KAOS_ONLY_CATALOG.find((k) => k.id === config.kaosId) ?? KAOS_ONLY_CATALOG[0];
  const color = COLORS.find((c) => c.id === config.colorId) ?? COLORS[0];
  const qty = Math.max(1, Math.min(5, Math.round(config.quantity || 1)));

  return {
    garmentName: kaos.name,
    colorName: color.name,
    effectiveSize: config.size,
    garmentPrice: kaos.price,
    designLabel: 'Kaos Polos',
    designPrice: 0,
    placementLabel: 'Tanpa Cetak',
    quantity: qty,
    useOwnShirt: false,
    total: kaos.price * qty,
  };
}

export function calculateCustomDesignSummary(config: CustomDesignOrderConfig): OrderSummary {
  const color = COLORS.find((c) => c.id === config.colorId) ?? COLORS[0];

  let baseDesignPrice = PRESET_DESIGNS[0].price;
  let designLabel = PRESET_DESIGNS[0].name;

  if (config.designSource === 'custom' && config.customDesign?.imageData) {
    baseDesignPrice = CUSTOM_DESIGN_PRINT_PRICE;
    designLabel = config.customDesign.title || config.customDesign.fileName || 'Desain Customer';
  } else {
    const preset = PRESET_DESIGNS.find((p) => p.id === config.presetId) ?? PRESET_DESIGNS[0];
    baseDesignPrice = preset.price;
    designLabel = preset.name;
  }

  const garmentPrice = config.useOwnShirt ? 0 : KAOS_BASE_PRICE_APP2;
  const designPrice = config.useOwnShirt ? baseDesignPrice + BYO_SHIRT_SURCHARGE : baseDesignPrice;

  return {
    garmentName: config.useOwnShirt ? 'Kaos Sendiri (BYO)' : 'Kaos Mesin BAILEY 24s',
    colorName: color.name,
    effectiveSize: config.size,
    garmentPrice,
    designLabel,
    designPrice,
    placementLabel: getPlacementLabel(config.designPos),
    quantity: 1,
    useOwnShirt: config.useOwnShirt,
    total: garmentPrice + designPrice,
  };
}

export function validateImageUploadMeta(
  mimeType: string,
  byteSize: number
): { valid: boolean; error?: string } {
  const normalizedMime = mimeType.toLowerCase().trim();
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(normalizedMime)) {
    return {
      valid: false,
      error: 'Format file harus PNG, JPG, WEBP, atau SVG.',
    };
  }
  if (byteSize <= 0) {
    return {
      valid: false,
      error: 'File gambar kosong atau tidak terbaca.',
    };
  }
  if (byteSize > MAX_UPLOAD_BYTES) {
    return {
      valid: false,
      error: 'Ukuran gambar melebihi batas 5 MB.',
    };
  }
  return { valid: true };
}

export function createSessionCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `BL-${suffix}`;
}

export function createInitialKaosStock(): Record<KaosOnlyId, number> {
  return {
    'kaos-basic': KAOS_ONLY_CATALOG[0].initialStock,
    'kaos-reguler': KAOS_ONLY_CATALOG[1].initialStock,
    'kaos-premium': KAOS_ONLY_CATALOG[2].initialStock,
    'kaos-oversize': KAOS_ONLY_CATALOG[3].initialStock,
  };
}
