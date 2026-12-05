import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { QrCode, Smartphone, Trash2 } from 'lucide-react';
import {
  APPAREL_SIZES,
  BYO_SHIRT_SURCHARGE,
  COLORS,
  CUSTOM_DESIGN_PRINT_PRICE,
  KAOS_BASE_PRICE_APP2,
  PRESET_DESIGNS,
  type ColorId,
  type DesignPosition,
  type GarmentSize,
  type PresetDesignOption,
} from '../data/catalog';
import {
  calculateCustomDesignSummary,
  clampDesignScale,
  formatRupiah,
  type CustomDesignPayload,
  type DesignSource,
  type OrderSummary,
} from '../utils/vendingLogic';
import { GarmentPreviewStage } from './GarmentPreviewStage';
import { QrCodeMatrix } from './QrCodeMatrix';

type DesignCategoryFilter = 'Semua' | PresetDesignOption['category'];
const DESIGN_CATEGORIES: DesignCategoryFilter[] = [
  'Semua',
  'Streetwear',
  'Surakarta',
  'Kampus',
  'Ilustrasi',
  'Minimalis',
];

const PLACEMENTS: { id: DesignPosition; label: string }[] = [
  { id: 'center', label: 'Tengah Dada' },
  { id: 'pocket', label: 'Dada Kiri' },
  { id: 'back', label: 'Punggung' },
];

interface CustomDesignAppProps {
  sessionId: string;
  uploadUrl: string;
  colorId: ColorId;
  size: GarmentSize;
  useOwnShirt: boolean;
  designSource: DesignSource;
  presetId: string;
  customDesign: CustomDesignPayload | null;
  designPos: DesignPosition;
  designScale: number;
  onChangeColor: (colorId: ColorId) => void;
  onChangeSize: (size: GarmentSize) => void;
  onChangeUseOwnShirt: (useOwn: boolean) => void;
  onSelectPreset: (presetId: string) => void;
  onUseCustomDesign: () => void;
  onClearCustomDesign: () => void;
  onChangePos: (pos: DesignPosition) => void;
  onChangeScale: (scale: number) => void;
  onOpenSimModal: () => void;
  onOpenMobileUploadPage: () => void;
  onProceedToCheckout: (summary: OrderSummary) => void;
}

export function CustomDesignApp({
  sessionId,
  uploadUrl,
  colorId,
  size,
  useOwnShirt,
  designSource,
  presetId,
  customDesign,
  designPos,
  designScale,
  onChangeColor,
  onChangeSize,
  onChangeUseOwnShirt,
  onSelectPreset,
  onUseCustomDesign,
  onClearCustomDesign,
  onChangePos,
  onChangeScale,
  onOpenSimModal,
  onOpenMobileUploadPage,
  onProceedToCheckout,
}: CustomDesignAppProps) {
  const [categoryFilter, setCategoryFilter] = useState<DesignCategoryFilter>('Semua');

  const filteredDesigns = useMemo(() => {
    if (categoryFilter === 'Semua') return PRESET_DESIGNS;
    return PRESET_DESIGNS.filter((d) => d.category === categoryFilter);
  }, [categoryFilter]);

  const orderSummary = useMemo(
    () =>
      calculateCustomDesignSummary({
        colorId,
        size,
        useOwnShirt,
        designSource,
        presetId,
        customDesign,
        designPos,
        designScale,
      }),
    [colorId, size, useOwnShirt, designSource, presetId, customDesign, designPos, designScale]
  );

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.42fr_1fr]">
      {/* Kolom Kiri: Pilihan Designku + Pengaturan + QR Design Customer */}
      <div className="space-y-9">
        <section id="pilihan-designku" aria-labelledby="heading-pilihan-designku">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="heading-pilihan-designku" className="font-display text-lg font-semibold text-[#1D1D1F]">
              Pilihan Designku
            </h2>
            <span className="text-xs text-[#6E6E73]">
              {PRESET_DESIGNS.length} desain siap cetak DTF/DTG · 5–10 menit
            </span>
          </div>

          {/* Sliding Apple Liquid Glass Segmented Category Bar */}
          <div
            className="liquid-glass-well mb-5 inline-flex flex-wrap rounded-2xl p-1"
            role="group"
            aria-label="Filter kategori desain"
          >
            {DESIGN_CATEGORIES.map((category) => {
              const isSelected = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCategoryFilter(category)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="design-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="liquid-glass-pill absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredDesigns.map((design) => {
                const isActive = designSource === 'preset' && presetId === design.id;
                return (
                  <motion.button
                    key={design.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectPreset(design.id)}
                    className={`liquid-glass-card flex flex-col rounded-2xl border p-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#0071E3] ring-1 ring-[#0071E3] !bg-[#0071E3]/[0.06]'
                        : 'border-white/80 hover:border-black/[0.18]'
                    }`}
                  >
                    <div className="mb-2.5 flex h-16 w-full items-center justify-center rounded-xl bg-white/75 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
                      <div
                        className="h-12 w-12 [&>svg]:h-full [&>svg]:w-full"
                        dangerouslySetInnerHTML={{ __html: design.svg }}
                      />
                    </div>
                    <span className="line-clamp-1 text-xs font-semibold text-[#1D1D1F]">
                      {design.name}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-1 text-[11px] text-[#6E6E73]">
                      <span className="truncate">{design.category}</span>
                      <span className="shrink-0 whitespace-nowrap font-mono tabular-nums text-[#1D1D1F]">
                        +{formatRupiah(design.price)}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Posisi Cetak & Ukuran Desain */}
          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-black/[0.08] pt-6 sm:grid-cols-2">
            <div>
              <p className="mb-2.5 text-xs font-semibold text-[#1D1D1F]">Posisi Cetak</p>
              <div className="liquid-glass-well inline-flex flex-wrap rounded-2xl p-1">
                {PLACEMENTS.map((pos) => {
                  const isSelected = designPos === pos.id;
                  return (
                    <button
                      key={pos.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onChangePos(pos.id)}
                      className={`relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isSelected ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="design-placement-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="liquid-glass-pill-dark absolute inset-0 rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{pos.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                <label htmlFor="design-scale-slider">Ukuran Desain</label>
                <span className="font-mono tabular-nums text-[#6E6E73]">{designScale}%</span>
              </div>
              <input
                id="design-scale-slider"
                type="range"
                min={60}
                max={130}
                step={5}
                value={designScale}
                onChange={(e) => onChangeScale(clampDesignScale(Number(e.target.value)))}
                className="studio-slider w-full"
              />
            </div>
          </div>
        </section>

        {/* QR untuk Mengisi Design dari Customer */}
        <section
          id="qr-customer"
          aria-labelledby="heading-qr-customer"
          className="liquid-glass-panel rounded-3xl p-6"
        >
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2 border-b border-black/[0.08] pb-3.5">
            <h2 id="heading-qr-customer" className="font-display text-lg font-semibold text-[#1D1D1F]">
              QR Design Customer
            </h2>
            <span className="text-xs font-medium text-[#6E6E73]">
              {designSource === 'custom' && customDesign
                ? `Desain customer aktif · ${customDesign.title}`
                : 'Menunggu scan customer'}
            </span>
          </div>

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="flex shrink-0 flex-col items-center rounded-2xl bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.04)]">
              <QrCodeMatrix
                value={uploadUrl}
                size={144}
                label={`QR Code upload desain customer untuk sesi ${sessionId}`}
              />
              <span className="mt-2 font-mono text-xs font-semibold text-[#1D1D1F]">
                {sessionId}
              </span>
            </div>

            <div className="flex-1 space-y-3">
              <div>
                <h3 className="font-display text-base font-semibold text-[#1D1D1F]">
                  Upload Gambar Sendiri dari HP
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6E6E73]">
                  Scan QR code menggunakan kamera HP untuk mengirim foto, logo komunitas, atau ilustrasi pribadi (PNG, JPG, SVG) tanpa minimum order. Biaya cetak kustom{' '}
                  <span className="font-mono font-semibold text-[#1D1D1F]">
                    +{formatRupiah(CUSTOM_DESIGN_PRINT_PRICE)}
                  </span>
                  .
                </p>
              </div>

              <AnimatePresence>
                {customDesign && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={customDesign.imageData}
                        alt={customDesign.title}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-lg bg-[#F5F5F7] object-contain p-0.5"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#1D1D1F]">
                          {customDesign.title}
                        </p>
                        <p className="text-xs text-[#6E6E73]">
                          {designSource === 'custom'
                            ? 'Sedang dipasang di preview baju'
                            : 'Tersimpan · klik Pasang untuk pakai'}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {designSource !== 'custom' && (
                        <button
                          type="button"
                          onClick={onUseCustomDesign}
                          className="rounded-full bg-[#1D1D1F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-black"
                        >
                          Pasang
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={onClearCustomDesign}
                        aria-label="Hapus desain customer"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] transition-colors hover:bg-black/10 hover:text-[#1D1D1F]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={onOpenSimModal}
                  className="liquid-glass-cta inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white transition-all whitespace-nowrap"
                >
                  <Smartphone className="h-4 w-4" aria-hidden="true" />
                  Simulasi Upload HP
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={onOpenMobileUploadPage}
                  className="liquid-glass-card inline-flex items-center gap-2 rounded-full border border-white/85 px-4 py-2.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/20 whitespace-nowrap"
                >
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  Buka Halaman Upload HP
                </motion.button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Kolom Kanan: Preview Studio Liquid Glass Sticky */}
      <aside className="liquid-glass-panel rounded-3xl p-5 lg:sticky lg:top-20">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-display text-base font-semibold text-[#1D1D1F]">Preview Baju</h2>
          <span className="text-xs text-[#6E6E73]">Cetak DTF 5–10 menit</span>
        </div>

        <GarmentPreviewStage
          garmentName={useOwnShirt ? 'Kaos Sendiri (BYO)' : 'Kaos Mesin BAILEY 24s'}
          cutStyle="regular"
          colorId={colorId}
          size={size}
          showDesign={true}
          designSource={designSource}
          presetId={presetId}
          customDesign={customDesign}
          designPos={designPos}
          designScale={designScale}
          compact={true}
        />

        {/* Opsi Kaos Mesin vs Bawa Kaos Sendiri (BYO) */}
        <div className="mt-3 border-t border-black/[0.08] pt-3">
          <p className="mb-1.5 text-xs font-medium text-[#6E6E73]">Sumber Kaos</p>
          <div
            className="liquid-glass-well grid grid-cols-2 rounded-2xl p-1"
            role="group"
            aria-label="Pilih sumber kaos"
          >
            <button
              type="button"
              aria-pressed={!useOwnShirt}
              onClick={() => onChangeUseOwnShirt(false)}
              className={`relative rounded-xl px-2.5 py-1.5 text-center text-xs font-semibold transition-colors whitespace-nowrap ${
                !useOwnShirt ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              {!useOwnShirt && (
                <motion.span
                  layoutId="app2-shirt-source-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="liquid-glass-pill-dark absolute inset-0 rounded-xl"
                />
              )}
              <span className="relative z-10">Kaos Mesin ({formatRupiah(KAOS_BASE_PRICE_APP2)})</span>
            </button>
            <button
              type="button"
              aria-pressed={useOwnShirt}
              onClick={() => onChangeUseOwnShirt(true)}
              className={`relative rounded-xl px-2.5 py-1.5 text-center text-xs font-semibold transition-colors whitespace-nowrap ${
                useOwnShirt ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              {useOwnShirt && (
                <motion.span
                  layoutId="app2-shirt-source-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="liquid-glass-pill-dark absolute inset-0 rounded-xl"
                />
              )}
              <span className="relative z-10">Bawa Sendiri (+{formatRupiah(BYO_SHIRT_SURCHARGE)})</span>
            </button>
          </div>
        </div>

        {/* Quick Color & Size tuning */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.08] pt-3">
          <div className="flex items-center gap-2">
            {COLORS.map((c) => {
              const isSelected = colorId === c.id;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  aria-label={`Pilih warna ${c.name}`}
                  aria-pressed={isSelected}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                  onClick={() => onChangeColor(c.id)}
                  className={`h-6 w-6 rounded-full border transition-shadow ${
                    isSelected ? 'ring-2 ring-[#0071E3] ring-offset-1' : ''
                  }`}
                  style={{ backgroundColor: c.hex, borderColor: c.stroke }}
                />
              );
            })}
          </div>
          <div className="liquid-glass-well inline-flex items-center gap-1 rounded-xl p-0.5">
            {APPAREL_SIZES.map((s) => {
              const isSelected = size === s;
              return (
                <button
                  key={s}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onChangeSize(s)}
                  className={`relative rounded-lg px-2 py-1 text-xs font-semibold transition-colors ${
                    isSelected ? 'text-white' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="app2-size-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="liquid-glass-pill-dark absolute inset-0 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{s}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 space-y-1.5 border-t border-black/[0.08] pt-3 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-[#6E6E73]">Kaos</span>
            <span className="font-medium tabular-nums text-[#1D1D1F]">
              {orderSummary.garmentName} ·{' '}
              {orderSummary.garmentPrice === 0 ? 'Milik Customer' : formatRupiah(orderSummary.garmentPrice)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#6E6E73]">Warna & Ukuran</span>
            <span className="font-medium text-[#1D1D1F]">
              {orderSummary.colorName} · {orderSummary.effectiveSize}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#6E6E73]">Sablon ({orderSummary.placementLabel})</span>
            <span className="font-medium tabular-nums text-[#1D1D1F]">
              {orderSummary.designLabel} · {formatRupiah(orderSummary.designPrice)}
            </span>
          </div>

          <div className="flex items-baseline justify-between border-t border-black/[0.08] pt-2.5">
            <div>
              <span className="font-display text-base font-semibold text-[#1D1D1F]">Total Bayar</span>
              {orderSummary.total <= 75000 && !useOwnShirt && (
                <p className="text-xs text-[#6E6E73]">46% lebih hemat dibanding marketplace</p>
              )}
            </div>
            <span
              data-testid="order-total-price"
              className="font-display text-2xl font-bold tabular-nums text-[#1D1D1F]"
            >
              {formatRupiah(orderSummary.total)}
            </span>
          </div>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onProceedToCheckout(orderSummary)}
          className="liquid-glass-cta mt-3.5 w-full rounded-full px-5 py-3 text-sm font-semibold text-white transition-all"
        >
          Lanjut ke Pembayaran QRIS
        </motion.button>
      </aside>
    </div>
  );
}
