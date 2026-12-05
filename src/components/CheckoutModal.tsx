import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { QrCodeMatrix } from './QrCodeMatrix';
import { formatRupiah, type OrderSummary } from '../utils/vendingLogic';

interface CheckoutModalProps {
  isOpen: boolean;
  sessionId: string;
  summary: OrderSummary;
  startAtProcessing?: boolean;
  isPlainKaosOrder?: boolean;
  onClose: () => void;
  onOrderCompleted: (orderNumber: string) => void;
}

const CUSTOM_VENDING_STAGES = [
  {
    progress: 25,
    title: 'Mengambil Bahan dari Rak Mesin',
    desc: 'Lengan mekanis memposisikan kaos sesuai ukuran pilihan Anda.',
  },
  {
    progress: 55,
    title: 'Mencetak Desain (DTF Presisi)',
    desc: 'Head printer menyemprotkan tinta tekstil resolusi tinggi.',
  },
  {
    progress: 85,
    title: 'Proses Heat Press 165°C',
    desc: 'Merekatkan hasil cetak agar tahan cuci dan awet.',
  },
  {
    progress: 100,
    title: 'Pesanan Siap Diambil',
    desc: 'Silakan ambil kaos Anda pada kompartemen pengambilan di bawah layar.',
  },
];

const PLAIN_VENDING_STAGES = [
  {
    progress: 35,
    title: 'Mengambil Kaos dari Rak Stok',
    desc: 'Lengan mekanis mengambil kaos sesuai warna dan ukuran pilihan Anda.',
  },
  {
    progress: 75,
    title: 'Pemeriksaan & Pengemasan Otomatis',
    desc: 'Kaos dilipat rapi dan dimasukkan ke kemasan siap bawa.',
  },
  {
    progress: 100,
    title: 'Kaos Siap Diambil',
    desc: 'Silakan ambil kaos Anda pada kompartemen pengambilan di bawah layar.',
  },
];

export function CheckoutModal({
  isOpen,
  sessionId,
  summary,
  startAtProcessing = false,
  isPlainKaosOrder = false,
  onClose,
  onOrderCompleted,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'qris' | 'processing' | 'done'>('qris');
  const [stageIndex, setStageIndex] = useState(0);
  const [orderNumber, setOrderNumber] = useState('');

  const stages = isPlainKaosOrder ? PLAIN_VENDING_STAGES : CUSTOM_VENDING_STAGES;

  const submitOrderRecord = async () => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          garmentName: summary.garmentName,
          colorName: summary.colorName,
          size: `${summary.effectiveSize}${summary.quantity > 1 ? ` (${summary.quantity} pcs)` : ''}`,
          designLabel: summary.designLabel,
          total: summary.total,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setOrderNumber(data.order?.orderNumber || `BL-${sessionId.slice(-4)}`);
      } else {
        setOrderNumber(`BL-${sessionId.slice(-4)}`);
      }
    } catch {
      setOrderNumber(`BL-${sessionId.slice(-4)}`);
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setStep('qris');
      setStageIndex(0);
      setOrderNumber('');
      return;
    }

    if (startAtProcessing) {
      setStageIndex(0);
      setStep('processing');
      void submitOrderRecord();
    }
  }, [isOpen, startAtProcessing]);

  useEffect(() => {
    if (!isOpen || step !== 'processing') return;

    const timer = window.setInterval(() => {
      setStageIndex((prev) => {
        if (prev >= stages.length - 1) {
          window.clearInterval(timer);
          setStep('done');
          return prev;
        }
        return prev + 1;
      });
    }, 750);

    return () => window.clearInterval(timer);
  }, [isOpen, step, stages.length]);

  const handleConfirmPayment = async () => {
    setStageIndex(0);
    setStep('processing');
    await submitOrderRecord();
  };

  const currentStage = stages[Math.min(stageIndex, stages.length - 1)];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            className="liquid-glass-panel w-full max-w-md rounded-3xl !bg-white/90 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.2)]"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2 id="checkout-modal-title" className="font-display text-xl font-bold text-[#1D1D1F]">
                  {step === 'qris'
                    ? 'Pembayaran QRIS'
                    : step === 'processing'
                      ? 'Mesin Sedang Memproses'
                      : 'Pesanan Selesai'}
                </h2>
                <p className="mt-0.5 text-xs text-[#6E6E73]">Sesi {sessionId}</p>
              </div>
              {step === 'qris' && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup jendela pembayaran"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] transition-colors hover:bg-black/10 hover:text-[#1D1D1F]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {step === 'qris' && (
              <div className="space-y-5">
                <div className="flex flex-col items-center rounded-2xl bg-[#F5F5F7] p-5">
                  <div className="rounded-2xl bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                    <QrCodeMatrix
                      value={`QRIS://BAILEY/${sessionId}/${summary.total}`}
                      size={164}
                      label={`Kode QRIS pembayaran sebesar ${formatRupiah(summary.total)}`}
                    />
                  </div>
                  <p className="mt-3 text-xs text-[#6E6E73]">Scan dengan aplikasi pembayaran QRIS apa saja</p>
                  <p className="mt-1 font-display text-2xl font-bold tabular-nums text-[#1D1D1F]">
                    {formatRupiah(summary.total)}
                  </p>
                </div>

                <div className="space-y-2 border-t border-black/[0.08] pt-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E6E73]">Item</span>
                    <span className="font-medium text-[#1D1D1F]">
                      {summary.garmentName} · {summary.colorName} · {summary.effectiveSize}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#6E6E73]">Desain</span>
                    <span className="font-medium text-[#1D1D1F]">
                      {summary.designLabel} ({summary.placementLabel})
                    </span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={handleConfirmPayment}
                  className="liquid-glass-cta w-full rounded-full px-5 py-3 text-sm font-semibold text-white transition-all"
                >
                  Simulasi Pembayaran Berhasil
                </motion.button>
              </div>
            )}

            {step === 'processing' && (
              <div className="space-y-5 py-4">
                <div className="flex items-center gap-3">
                  <Loader2 className="h-6 w-6 animate-spin text-[#0071E3]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-semibold text-[#1D1D1F]">{currentStage.title}</p>
                    <p className="text-sm text-[#6E6E73]">{currentStage.desc}</p>
                  </div>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-[#F5F5F7]">
                  <div
                    className="h-full rounded-full bg-[#0071E3] transition-all duration-500 ease-out"
                    style={{ width: `${currentStage.progress}%` }}
                  />
                </div>

                <p className="font-mono text-xs tabular-nums text-[#6E6E73]">
                  Progres mesin: {currentStage.progress}%
                </p>
              </div>
            )}

            {step === 'done' && (
              <div className="space-y-5 py-2 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[#6E6E73]">
                    NOMOR PESANAN: {orderNumber || 'BL-1001'}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#1D1D1F]">
                    {isPlainKaosOrder ? 'Kaos Anda Siap Diambil' : 'Baju Anda Siap Diambil'}
                  </p>
                  <p className="mt-1 text-sm text-[#6E6E73]">
                    Silakan ambil {summary.quantity}× {summary.garmentName} ({summary.effectiveSize}) di kompartemen pengambilan bawah.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onOrderCompleted(orderNumber || 'BL-1001')}
                  className="w-full rounded-full bg-[#1D1D1F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
                >
                  Selesai & Transaksi Baru
                </motion.button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
