import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import {
  APPAREL_SIZES,
  COLORS,
  KAOS_ONLY_CATALOG,
  PRICE_RANGES,
  type ColorId,
  type GarmentSize,
  type KaosOnlyId,
  type PriceRangeId,
} from '../data/catalog';
import {
  calculateKaosOnlySummary,
  filterKaosByPriceRange,
  formatRupiah,
  type OrderSummary,
} from '../utils/vendingLogic';
import { GarmentPreviewStage } from './GarmentPreviewStage';
import { QrCodeMatrix } from './QrCodeMatrix';

interface KaosOnlyAppProps {
  sessionId: string;
  stockByKaos: Record<KaosOnlyId, number>;
  onCompletePayment: (kaosId: KaosOnlyId, quantity: number, summary: OrderSummary) => void;
}

export function KaosOnlyApp({
  sessionId,
  stockByKaos,
  onCompletePayment,
}: KaosOnlyAppProps) {
  const [priceRangeId, setPriceRangeId] = useState<PriceRangeId>('all');
  const [kaosId, setKaosId] = useState<KaosOnlyId>('kaos-reguler');
  const [colorId, setColorId] = useState<ColorId>('white');
  const [size, setSize] = useState<GarmentSize>('L');
  const [quantity, setQuantity] = useState<number>(1);

  const visibleKaos = useMemo(() => filterKaosByPriceRange(priceRangeId), [priceRangeId]);

  const activeKaos = useMemo(
    () => KAOS_ONLY_CATALOG.find((k) => k.id === kaosId) ?? KAOS_ONLY_CATALOG[0],
    [kaosId]
  );

  const activeColor = useMemo(
    () => COLORS.find((c) => c.id === colorId) ?? COLORS[0],
    [colorId]
  );

  const activeRange = useMemo(
    () => PRICE_RANGES.find((r) => r.id === priceRangeId) ?? PRICE_RANGES[0],
    [priceRangeId]
  );

  const currentStock = stockByKaos[kaosId] ?? 0;

  const summary = useMemo(
    () =>
      calculateKaosOnlySummary({
        kaosId,
        colorId,
        size,
        quantity: Math.min(quantity, Math.max(1, currentStock)),
      }),
    [kaosId, colorId, size, quantity, currentStock]
  );

  const handleRangeChange = (nextRange: PriceRangeId) => {
    setPriceRangeId(nextRange);
    const matching = filterKaosByPriceRange(nextRange);
    if (matching.length > 0 && !matching.some((item) => item.id === kaosId)) {
      setKaosId(matching[0].id);
      setQuantity(1);
    }
  };

  const handleSelectKaos = (nextId: KaosOnlyId) => {
    setKaosId(nextId);
    const nextStock = stockByKaos[nextId] ?? 0;
    setQuantity((prev) => Math.max(1, Math.min(prev, Math.max(1, nextStock))));
  };

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
      {/* Kolom Kiri: Configurator ala Apple/Google Store */}
      <section aria-labelledby="heading-kaos-only" className="space-y-7">
        {/* Step 1: Rentang Harga & Pilihan Kaos */}
        <div className="border-b border-black/[0.08] pb-7">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 id="heading-kaos-only" className="font-display text-lg font-semibold text-[#1D1D1F]">
                Pilih Model Kaos
              </h2>
              <p className="mt-0.5 text-xs text-[#6E6E73]">
                Kemasan higienis siap pakai · {activeKaos.material} · Stok {currentStock}
              </p>
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-[#6E6E73]">
              Rentang {activeRange.rangeText}
            </span>
          </div>

          <div className="mb-4">
            <p className="mb-2 text-xs font-medium text-[#6E6E73]">Rentang Harga</p>
            <div
              className="liquid-glass-well inline-flex flex-wrap rounded-2xl p-1"
              role="group"
              aria-label="Filter rentang harga kaos"
            >
              {PRICE_RANGES.map((range) => {
                const isSelected = priceRangeId === range.id;
                return (
                  <button
                    key={range.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleRangeChange(range.id)}
                    className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="kaos-price-range-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="liquid-glass-pill absolute inset-0 rounded-xl"
                      />
                    )}
                    <span className="relative z-10">{range.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleKaos.map((item) => {
              const isActive = kaosId === item.id;
              const itemStock = stockByKaos[item.id] ?? 0;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  disabled={itemStock === 0}
                  aria-pressed={isActive}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleSelectKaos(item.id)}
                  className={`liquid-glass-card flex flex-col items-start rounded-2xl border p-4 text-left transition-colors ${
                    isActive
                      ? 'border-[#0071E3] ring-1 ring-[#0071E3] !bg-[#0071E3]/[0.06]'
                      : 'border-white/80 hover:border-black/[0.18]'
                  } disabled:cursor-not-allowed disabled:opacity-45`}
                >
                  <div className="flex w-full items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1D1D1F]">{item.name}</span>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#0071E3]">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                  <span className="mt-1 text-xs text-[#6E6E73]">{item.material}</span>
                  <span className="mt-2.5 text-xs font-medium text-[#1D1D1F]/70">
                    {itemStock > 0 ? `Tersedia ${itemStock} pcs` : 'Stok habis'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Warna & Ukuran + Jumlah */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold text-[#1D1D1F]">
              Warna · <span className="font-normal text-[#6E6E73]">{activeColor.name}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {COLORS.map((c) => {
                const isSelected = colorId === c.id;
                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    aria-label={`Pilih warna ${c.name}`}
                    aria-pressed={isSelected}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                    onClick={() => setColorId(c.id)}
                    className={`h-9 w-9 rounded-full border transition-shadow ${
                      isSelected ? 'ring-2 ring-[#0071E3] ring-offset-2' : ''
                    }`}
                    style={{ backgroundColor: c.hex, borderColor: c.stroke }}
                  />
                );
              })}
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-3 text-sm font-semibold text-[#1D1D1F]">Ukuran</p>
              <div className="liquid-glass-well inline-flex flex-wrap gap-1.5 rounded-2xl p-1">
                {APPAREL_SIZES.map((s) => {
                  const isSelected = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSize(s)}
                      className={`relative min-w-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                        isSelected ? 'text-white' : 'text-[#1D1D1F] hover:text-black'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="app1-size-pill"
                          transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                          className="liquid-glass-pill-dark absolute inset-0 rounded-xl"
                        />
                      )}
                      <span className="relative z-10">{s}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-sm font-semibold text-[#1D1D1F]">Jumlah Beli</p>
              <div className="liquid-glass-well inline-flex items-center gap-3 rounded-2xl px-2.5 py-1.5">
                <motion.button
                  type="button"
                  aria-label="Kurangi jumlah kaos"
                  whileTap={{ scale: 0.9 }}
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="liquid-glass-pill flex h-8 w-8 items-center justify-center rounded-xl text-[#1D1D1F] transition-transform hover:scale-105 disabled:opacity-40"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
                <span className="min-w-[24px] text-center font-mono text-sm font-semibold tabular-nums text-[#1D1D1F]">
                  {summary.quantity}
                </span>
                <motion.button
                  type="button"
                  aria-label="Tambah jumlah kaos"
                  whileTap={{ scale: 0.9 }}
                  disabled={quantity >= Math.min(5, currentStock)}
                  onClick={() => setQuantity((q) => Math.min(5, currentStock, q + 1))}
                  className="liquid-glass-pill flex h-8 w-8 items-center justify-center rounded-xl text-[#1D1D1F] transition-transform hover:scale-105 disabled:opacity-40"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kolom Kanan: Preview Studio Liquid Glass + QR Pembayaran Langsung */}
      <aside className="liquid-glass-panel rounded-3xl p-6 lg:sticky lg:top-20">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-base font-semibold text-[#1D1D1F]">Preview & QR Pembayaran</h2>
          <span className="font-mono text-xs text-[#6E6E73]">{sessionId}</span>
        </div>

        <GarmentPreviewStage
          garmentName={activeKaos.name}
          cutStyle={activeKaos.cutStyle}
          colorId={colorId}
          size={size}
          showDesign={false}
        />

        <div className="mt-4 space-y-2 border-t border-black/[0.08] pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-[#6E6E73]">Kaos</span>
            <span className="font-medium tabular-nums text-[#1D1D1F]">
              {summary.garmentName} · {formatRupiah(summary.garmentPrice)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-[#6E6E73]">Warna & Ukuran</span>
            <span className="font-medium text-[#1D1D1F]">
              {summary.colorName} · {summary.effectiveSize} ({summary.quantity} pcs)
            </span>
          </div>
          <div className="flex items-baseline justify-between border-t border-black/[0.08] pt-3">
            <span className="font-display text-base font-semibold text-[#1D1D1F]">Total Bayar</span>
            <span
              data-testid="kaos-only-total"
              className="font-display text-2xl font-bold tabular-nums text-[#1D1D1F]"
            >
              {formatRupiah(summary.total)}
            </span>
          </div>
        </div>

        {/* QR Pembayaran QRIS Langsung */}
        <div className="liquid-glass-card mt-4 flex flex-col items-center gap-4 rounded-2xl border border-white/85 p-4 sm:flex-row sm:text-left">
          <div className="shrink-0 rounded-xl bg-white/80 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,1)]">
            <QrCodeMatrix
              value={`QRIS://BAILEY/POLOS/${sessionId}/${summary.total}`}
              size={108}
              label={`QR Pembayaran QRIS kaos sebesar ${formatRupiah(summary.total)}`}
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#1D1D1F]">Pembayaran QRIS Instan</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6E6E73]">
                Scan QR untuk mengambil {summary.garmentName} ({summary.quantity} pcs) dalam &lt; 3 menit.
              </p>
            </div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              disabled={currentStock === 0}
              onClick={() => onCompletePayment(kaosId, summary.quantity, summary)}
              className="liquid-glass-cta w-full rounded-full px-4 py-2.5 text-xs font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
            >
              {currentStock === 0 ? 'Stok Kaos Habis' : 'Simulasi Pembayaran QRIS Berhasil'}
            </motion.button>
          </div>
        </div>
      </aside>
    </div>
  );
}
