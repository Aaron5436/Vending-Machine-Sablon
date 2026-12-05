import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { UploadCloud, X } from 'lucide-react';
import type { CustomDesignPayload } from '../utils/vendingLogic';
import { validateImageUploadMeta } from '../utils/vendingLogic';

interface MobileSimModalProps {
  isOpen: boolean;
  sessionId: string;
  onClose: () => void;
  onDesignUploaded: (design: CustomDesignPayload) => void;
}

const SAMPLE_CUSTOMER_DESIGNS = [
  {
    title: 'Naga Kosmik HP',
    fileName: 'naga-kosmik-customer.svg',
    imageData:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" fill="#0F172A" stroke="#38BDF8" stroke-width="4"/><path d="M40 110 C35 65, 65 32, 106 42 C126 48, 126 76, 102 82" fill="none" stroke="#F97316" stroke-width="9" stroke-linecap="round"/><circle cx="102" cy="48" r="6" fill="#FACC15"/><text x="80" y="132" font-family="sans-serif" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle">BAILEY</text></svg>'
      ),
  },
  {
    title: 'Event Kampus UNS',
    fileName: 'event-kampus-uns.svg',
    imageData:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect x="14" y="14" width="132" height="132" rx="22" fill="#1D4ED8"/><rect x="28" y="34" width="104" height="30" rx="6" fill="#FACC15"/><text x="80" y="54" font-family="sans-serif" font-size="15" font-weight="800" fill="#18181B" text-anchor="middle">PANITIA</text><text x="80" y="108" font-family="sans-serif" font-size="22" font-weight="800" fill="#FFFFFF" text-anchor="middle">SOLO 26</text></svg>'
      ),
  },
  {
    title: 'Kado Spesial',
    fileName: 'kado-spesial.svg',
    imageData:
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect x="18" y="18" width="124" height="124" rx="24" fill="#FFF7ED" stroke="#EA580C" stroke-width="5"/><path d="M80 120 C46 94, 30 72, 30 54 A24 24 0 0 1 80 46 A24 24 0 0 1 130 54 C130 72, 114 94, 80 120 Z" fill="#EF4444"/></svg>'
      ),
  },
];

export function MobileSimModal({
  isOpen,
  sessionId,
  onClose,
  onDesignUploaded,
}: MobileSimModalProps) {
  const [imageData, setImageData] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validateImageUploadMeta(file.type, file.size);
    if (!validation.valid) {
      setError(validation.error || 'Format gambar tidak didukung.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result;
      if (typeof result === 'string') {
        setImageData(result);
        setFileName(file.name);
        setTitle(file.name.replace(/\.[^/.]+$/, '').slice(0, 32));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: (typeof SAMPLE_CUSTOMER_DESIGNS)[number]) => {
    setError('');
    setImageData(sample.imageData);
    setFileName(sample.fileName);
    setTitle(sample.title);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!imageData) {
      setError('Pilih gambar dari perangkat Anda atau pilih salah satu contoh di bawah.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    try {
      const payload = {
        imageData,
        fileName: fileName || 'desain-customer.png',
        title: title.trim() || fileName || 'Desain Customer',
      };

      const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/design`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || 'Gagal menyimpan desain customer.');
      }

      onDesignUploaded({
        ...payload,
        uploadedAt: Date.now(),
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal mengirim desain.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
          aria-labelledby="sim-modal-title"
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
                <h2 id="sim-modal-title" className="font-display text-xl font-bold text-[#1D1D1F]">
                  Simulasi Upload dari HP Customer
                </h2>
                <p className="mt-1 text-sm text-[#6E6E73]">
                  Uji alur scan QR mesin BAILEY untuk sesi{' '}
                  <span className="font-mono font-semibold text-[#1D1D1F]">{sessionId}</span>.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela simulasi upload"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] transition-colors hover:bg-black/10 hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.16] bg-[#F5F5F7] px-4 py-5 text-center transition-colors hover:border-[#0071E3] hover:bg-[#0071E3]/[0.04]">
                <UploadCloud className="mb-2 h-6 w-6 text-[#6E6E73]" aria-hidden="true" />
                <span className="text-sm font-semibold text-[#1D1D1F]">
                  {fileName ? fileName : 'Pilih file gambar (PNG, JPG, SVG, WEBP)'}
                </span>
                <span className="mt-0.5 text-xs text-[#6E6E73]">Maksimal ukuran file 5 MB</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <div>
                <p className="mb-2 text-xs font-medium text-[#6E6E73]">Atau pilih contoh desain dari HP:</p>
                <div className="grid grid-cols-3 gap-2.5">
                  {SAMPLE_CUSTOMER_DESIGNS.map((sample) => (
                    <motion.button
                      key={sample.title}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleSelectSample(sample)}
                      className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-center transition-colors ${
                        fileName === sample.fileName
                          ? 'border-[#0071E3] bg-[#0071E3]/[0.04] ring-1 ring-[#0071E3]'
                          : 'border-black/[0.08] bg-white hover:border-black/[0.22]'
                      }`}
                    >
                      <img
                        src={sample.imageData}
                        alt={sample.title}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-lg object-contain"
                      />
                      <span className="line-clamp-1 text-xs font-medium text-[#1D1D1F]">{sample.title}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {imageData && (
                <div className="flex items-center gap-3 rounded-2xl bg-[#F5F5F7] p-3">
                  <img
                    src={imageData}
                    alt="Pratinjau gambar terpilih"
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-xl bg-white object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <label htmlFor="sim-title-input" className="block text-xs font-medium text-[#6E6E73]">
                      Label Desain
                    </label>
                    <input
                      id="sim-title-input"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-black/[0.12] bg-white px-2.5 py-1.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-black/[0.12] px-4 py-2 text-xs font-semibold text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
                >
                  Batal
                </button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  disabled={isSubmitting}
                  className="liquid-glass-cta rounded-full px-5 py-2 text-xs font-semibold text-white transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Mengirim...' : 'Pasang ke Baju'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
