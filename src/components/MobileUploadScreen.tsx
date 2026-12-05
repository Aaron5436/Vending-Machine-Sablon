import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ImagePlus, UploadCloud } from 'lucide-react';
import { validateImageUploadMeta } from '../utils/vendingLogic';

interface MobileUploadScreenProps {
  sessionId: string;
  onBackToKiosk: () => void;
}

const SAMPLE_MOBILE_GRAPHIC =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" rx="24" fill="#0F2B6B"/><circle cx="80" cy="64" r="30" fill="#FACC15"/><text x="80" y="122" font-family="sans-serif" font-size="18" font-weight="800" fill="#FFFFFF" text-anchor="middle">BAILEY</text></svg>'
  );

export function MobileUploadScreen({ sessionId, onBackToKiosk }: MobileUploadScreenProps) {
  const [imageData, setImageData] = useState<string | null>(null);
  const [fileName, setFileName] = useState('');
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setError('');
    setSentSuccess(false);
    const file = event.target.files?.[0];
    if (!file) return;

    const validation = validateImageUploadMeta(file.type, file.size);
    if (!validation.valid) {
      setError(validation.error || 'File gambar tidak valid.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (loadEvent) => {
      const result = loadEvent.target?.result;
      if (typeof result === 'string') {
        setImageData(result);
        setFileName(file.name);
        if (!title) {
          setTitle(file.name.replace(/\.[^/.]+$/, '').slice(0, 32));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseSample = () => {
    setError('');
    setSentSuccess(false);
    setImageData(SAMPLE_MOBILE_GRAPHIC);
    setFileName('desain-bailey-hp.svg');
    setTitle('Desain Custom HP');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!imageData) {
      setError('Silakan pilih gambar dari galeri HP Anda terlebih dahulu.');
      return;
    }

    setIsSending(true);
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
        throw new Error(body.error || 'Gagal mengirim gambar ke mesin vending.');
      }

      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('kaosbox_upload');
        bc.postMessage({
          type: 'CUSTOMER_DESIGN_UPLOADED',
          sessionId,
          design: {
            ...payload,
            uploadedAt: Date.now(),
          },
        });
        bc.close();
      }

      setSentSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim desain.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="liquid-glass-panel mx-auto max-w-md rounded-3xl p-7"
      >
        <div className="mb-6 flex items-center justify-between border-b border-black/[0.08] pb-4">
          <div>
            <p className="font-display text-lg font-bold text-[#1D1D1F]">BAILEY</p>
            <p className="text-xs text-[#6E6E73]">Upload Desain Customer · Sesi {sessionId}</p>
          </div>
          <button
            type="button"
            onClick={onBackToKiosk}
            className="text-xs font-semibold text-[#0071E3] hover:underline whitespace-nowrap"
          >
            Layar Mesin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#1D1D1F]">
              Kirim Desain Anda
            </h1>
            <p className="mt-1 text-sm text-[#6E6E73]">
              Pilih gambar PNG, JPG, WEBP, atau SVG dari HP untuk langsung dicetak di mesin BAILEY dalam 5–10 menit.
            </p>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-black/[0.16] bg-[#F5F5F7] px-4 py-6 text-center transition-colors hover:border-[#0071E3] hover:bg-[#0071E3]/[0.04]">
            <UploadCloud className="mb-2 h-7 w-7 text-[#6E6E73]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#1D1D1F]">
              {fileName ? fileName : 'Ketuk untuk pilih gambar dari HP'}
            </span>
            <span className="mt-1 text-xs text-[#6E6E73]">Maksimal 5 MB · PNG / JPG / SVG</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="sr-only"
            />
          </label>

          <div className="flex items-center justify-between">
            <span className="text-xs text-[#6E6E73]">Ingin uji coba cepat?</span>
            <button
              type="button"
              onClick={handleUseSample}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              Pakai Contoh Gambar
            </button>
          </div>

          {imageData && (
            <div className="flex flex-col items-center rounded-2xl bg-[#F5F5F7] p-4">
              <img
                src={imageData}
                alt="Preview desain customer"
                referrerPolicy="no-referrer"
                className="max-h-40 rounded-xl object-contain"
              />
            </div>
          )}

          <div>
            <label htmlFor="mobile-design-title" className="mb-1.5 block text-sm font-medium text-[#1D1D1F]">
              Nama Desain (Opsional)
            </label>
            <input
              id="mobile-design-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Logo Acara Kampus 2026"
              maxLength={40}
              className="w-full rounded-xl border border-black/[0.12] px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:border-[#0071E3] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          {sentSuccess && (
            <div
              role="status"
              className="flex items-start gap-2.5 rounded-xl bg-emerald-50 px-3.5 py-3 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>Desain terkirim ke sesi {sessionId}. Silakan lihat layar mesin BAILEY.</span>
            </div>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            disabled={isSending}
            className="liquid-glass-cta w-full rounded-full px-5 py-3 text-sm font-semibold text-white transition-all disabled:opacity-50"
          >
            {isSending ? 'Mengirim Desain...' : 'Kirim Desain ke Mesin'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
