import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  COMPANY_PROFILE,
  COMPETITOR_ROWS,
  FUNNEL_STAGES,
  MARKET_METRICS,
  TRIPLE_BOTTOM_LINE,
} from '../data/businessData';

type ShowcaseTab = 'funnel' | 'kompetitor' | 'keberlanjutan';

interface BusinessShowcaseViewProps {
  onTryApp1: () => void;
  onTryApp2: () => void;
}

const SHOWCASE_TABS: { id: ShowcaseTab; label: string }[] = [
  { id: 'funnel', label: 'Marketing Funnel' },
  { id: 'kompetitor', label: 'Analisis Kompetitor' },
  { id: 'keberlanjutan', label: '3P & Tim Pengelola' },
];

export function BusinessShowcaseView({ onTryApp1, onTryApp2 }: BusinessShowcaseViewProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('funnel');

  return (
    <div className="space-y-12">
      {/* Split Hero: Apple/Google Hardware Presentation */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.05fr_1.3fr]">
        <div className="overflow-hidden rounded-3xl bg-[#0F2B6B] shadow-[0_12px_36px_rgba(0,0,0,0.08)]">
          <div className="relative h-full min-h-[360px] w-full">
            <img
              src="/assets/aistudio/photo_d5f799d4.jpg"
              alt="Unit fisik mesin vending BAILEY Custom T-Shirt Printer di pusat perbelanjaan"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between py-2 sm:py-4">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0071E3]">
                {COMPANY_PROFILE.company} · {COMPANY_PROFILE.city}
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
                {COMPANY_PROFILE.brand} {COMPANY_PROFILE.productTitle}
              </h2>
            </div>

            <p className="text-[15px] leading-relaxed text-[#6E6E73]">
              Mesin penjual otomatis sablon kaos custom berbasis digital printing (DTF/DTG) dan heat press otomatis. Menjawab kendala minimum order (MOQ) dan waktu tunggu konvensional—kini siapa saja bisa mencetak 1 pcs kaos dalam 5–10 menit di ruang publik.
            </p>

            <div className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-black/[0.08] pt-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-[#1D1D1F]">Proses 5–10 Menit/Pcs</p>
                <p className="mt-0.5 text-xs text-[#6E6E73]">Tanpa antre, tanpa PreOrder berhari-hari</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1D1D1F]">Tanpa MOQ (Bisa 1 Pcs)</p>
                <p className="mt-0.5 text-xs text-[#6E6E73]">Harga Rp 75.000/pcs · 46% lebih hemat</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1D1D1F]">Kaos Mesin / Kaos Sendiri</p>
                <p className="mt-0.5 text-xs text-[#6E6E73]">Pilih stok mesin atau bawa kaos pribadi</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1D1D1F]">Titik Strategis Surakarta</p>
                <p className="mt-0.5 text-xs text-[#6E6E73]">{COMPANY_PROFILE.locations.join(' · ')}</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-black/[0.08] pt-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={onTryApp2}
              className="liquid-glass-cta rounded-full px-5 py-2.5 text-xs font-semibold text-white transition-all whitespace-nowrap"
            >
              Buka Studio Custom Design
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={onTryApp1}
              className="liquid-glass-card rounded-full border border-white/85 px-5 py-2.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/20 whitespace-nowrap"
            >
              Buka Vending Kaos Polos
            </motion.button>
          </div>
        </div>
      </section>

      {/* Unified Architectural Liquid Glass Strip (Apple Spec Style) */}
      <section
        aria-label="Metrik pasar dan validasi pelanggan"
        className="liquid-glass-panel grid grid-cols-1 divide-y divide-black/[0.08] rounded-3xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        {MARKET_METRICS.map((metric) => (
          <div key={metric.label} className="p-6">
            <p className="text-xs font-medium text-[#6E6E73]">{metric.label}</p>
            <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-[#1D1D1F]">
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-[#6E6E73]">{metric.detail}</p>
          </div>
        ))}
      </section>

      {/* Interactive Business Data Tabs */}
      <section className="border-t border-black/[0.08] pt-10">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
              Data Riset Pasar & Operasional Kelompok 4
            </h3>
            <p className="mt-1 text-xs text-[#6E6E73]">
              Berdasarkan Lean Canvas, Competitor Analysis, Validasi GOOTB (25 Responden), & Marketing Funnel
            </p>
          </div>

          <div className="liquid-glass-well inline-flex shrink-0 rounded-2xl p-1" role="tablist">
            {SHOWCASE_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="business-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="liquid-glass-pill absolute inset-0 rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'funnel' && (
            <motion.div
              key="funnel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.2fr_1fr]"
            >
              <div className="liquid-glass-panel divide-y divide-black/[0.08] rounded-3xl px-6 py-2">
                {FUNNEL_STAGES.map((stage) => (
                  <div key={stage.step} className="py-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-[#1D1D1F]">
                        {stage.step}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#0071E3]">
                        {stage.metric}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">{stage.summary}</p>
                  </div>
                ))}
              </div>

              <div className="liquid-glass-panel overflow-hidden rounded-3xl p-4">
                <img
                  src="/assets/aistudio/GAMBAR_FUNNEL_2a41d432.jpg"
                  alt="Diagram Marketing Funnel PT Bailey De Haine"
                  referrerPolicy="no-referrer"
                  className="w-full rounded-2xl object-contain"
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'kompetitor' && (
            <motion.div
              key="kompetitor"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass-panel overflow-x-auto rounded-3xl p-6"
            >
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead>
                  <tr className="border-b border-black/[0.08] text-xs text-[#6E6E73]">
                    <th className="py-3 pr-4 font-semibold">Brand / Layanan</th>
                    <th className="py-3 pr-4 font-semibold">Kategori</th>
                    <th className="py-3 pr-4 font-semibold">Harga Satuan</th>
                    <th className="py-3 pr-4 font-semibold">Waktu Perolehan</th>
                    <th className="py-3 font-semibold">Catatan Utama</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.06] text-xs">
                  {COMPETITOR_ROWS.map((row) => (
                    <tr
                      key={row.name}
                      className={
                        row.type === 'BAILEY'
                          ? 'bg-[#0071E3]/[0.07] font-medium text-[#1D1D1F]'
                          : 'text-[#1D1D1F]/80'
                      }
                    >
                      <td className="py-3.5 pr-4 font-semibold text-[#1D1D1F]">{row.name}</td>
                      <td className="py-3.5 pr-4">{row.type}</td>
                      <td className="py-3.5 pr-4 font-mono tabular-nums">{row.price}</td>
                      <td className="py-3.5 pr-4">{row.leadTime}</td>
                      <td className="py-3.5 text-[#6E6E73]">{row.customOption}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}

          {activeTab === 'keberlanjutan' && (
            <motion.div
              key="keberlanjutan"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-2"
            >
              <div className="space-y-4">
                <h4 className="font-display text-sm font-semibold text-[#1D1D1F]">
                  Tiga Pilar Keberlanjutan (Profit · People · Planet)
                </h4>
                <div className="liquid-glass-panel divide-y divide-black/[0.08] rounded-3xl px-6 py-2">
                  {TRIPLE_BOTTOM_LINE.map((item) => (
                    <div key={item.pillar} className="py-4">
                      <p className="text-xs font-semibold text-[#1D1D1F]">{item.pillar}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">{item.point}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-4 font-display text-sm font-semibold text-[#1D1D1F]">
                  Tim Pengelola — Kelompok 4 Manajemen C
                </h4>
                <div className="liquid-glass-panel divide-y divide-black/[0.08] rounded-3xl px-6 py-1">
                  {COMPANY_PROFILE.team.map((member) => (
                    <div key={member.nim} className="flex items-center justify-between gap-4 py-3.5 text-xs">
                      <div>
                        <p className="font-semibold text-[#1D1D1F]">{member.name}</p>
                        <p className="text-[#6E6E73]">{member.role}</p>
                      </div>
                      <span className="font-mono tabular-nums text-[#6E6E73]">{member.nim}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
