import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCustomDesignSummary,
  calculateKaosOnlySummary,
  clampDesignScale,
  createSessionCode,
  filterKaosByPriceRange,
  formatRupiah,
  validateImageUploadMeta,
} from './vendingLogic';
import {
  BYO_SHIRT_SURCHARGE,
  CUSTOM_DESIGN_PRINT_PRICE,
  KAOS_BASE_PRICE_APP2,
  KAOS_ONLY_CATALOG,
  PRESET_DESIGNS,
} from '../data/catalog';

test('KAOS_ONLY_CATALOG contains only t-shirt products in BAILEY Rp50k-Rp90k range', () => {
  assert.equal(KAOS_ONLY_CATALOG.length, 4);
  for (const item of KAOS_ONLY_CATALOG) {
    assert.match(item.name.toLowerCase(), /kaos/);
  }
  const prices = KAOS_ONLY_CATALOG.map((k) => k.price);
  assert.equal(Math.min(...prices), 50000);
  assert.equal(Math.max(...prices), 90000);
});

test('filterKaosByPriceRange filters kaos options accurately', () => {
  assert.equal(filterKaosByPriceRange('all').length, 4);
  const hemat = filterKaosByPriceRange('hemat');
  assert.ok(hemat.every((k) => k.price >= 50000 && k.price <= 60000));
  const premium = filterKaosByPriceRange('premium');
  assert.ok(premium.every((k) => k.price >= 75000 && k.price <= 90000));
});

test('calculateKaosOnlySummary calculates total with quantity and zero design fee', () => {
  const summary = calculateKaosOnlySummary({
    kaosId: 'kaos-premium',
    colorId: 'black',
    size: 'XL',
    quantity: 2,
  });

  assert.equal(summary.garmentName, 'Kaos Premium 20s');
  assert.equal(summary.colorName, 'Hitam Pekat');
  assert.equal(summary.effectiveSize, 'XL');
  assert.equal(summary.designPrice, 0);
  assert.equal(summary.total, 150000);
});

test('PRESET_DESIGNS has 16 graphic designs and excludes plain no-design option', () => {
  assert.equal(PRESET_DESIGNS.length, 16);
  assert.equal(
    PRESET_DESIGNS.some((d) => d.id === 'none' || d.price === 0 || /polos/i.test(d.name)),
    false
  );
});

test('calculateCustomDesignSummary hits Rp75.000 target for machine shirt + preset and supports BYO shirt', () => {
  const machineSummary = calculateCustomDesignSummary({
    colorId: 'navy',
    size: 'M',
    useOwnShirt: false,
    designSource: 'preset',
    presetId: 'naga-kosmik',
    customDesign: null,
    designPos: 'center',
    designScale: 100,
  });
  assert.equal(machineSummary.total, 75000);

  const byoSummary = calculateCustomDesignSummary({
    colorId: 'black',
    size: 'L',
    useOwnShirt: true,
    designSource: 'custom',
    presetId: 'naga-kosmik',
    customDesign: {
      imageData: 'data:image/png;base64,abc',
      fileName: 'logo.png',
      title: 'Logo Tim',
      uploadedAt: 123,
    },
    designPos: 'pocket',
    designScale: 90,
  });
  assert.equal(byoSummary.garmentPrice, 0);
  assert.equal(byoSummary.designPrice, CUSTOM_DESIGN_PRINT_PRICE + BYO_SHIRT_SURCHARGE);
  assert.equal(byoSummary.total, CUSTOM_DESIGN_PRINT_PRICE + BYO_SHIRT_SURCHARGE);
  assert.equal(KAOS_BASE_PRICE_APP2, 50000);
});

test('formatRupiah, clampDesignScale, validateImageUploadMeta, and createSessionCode behave deterministically', () => {
  assert.equal(formatRupiah(75000), 'Rp 75.000');
  assert.equal(clampDesignScale(40), 60);
  assert.equal(clampDesignScale(150), 130);
  assert.equal(validateImageUploadMeta('image/png', 1024).valid, true);
  assert.equal(validateImageUploadMeta('application/pdf', 1024).valid, false);
  assert.match(createSessionCode(), /^BL-[A-Z0-9]{4}$/);
});
