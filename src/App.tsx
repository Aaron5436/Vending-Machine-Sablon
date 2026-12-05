import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';
import {
  PRESET_DESIGNS,
  type ColorId,
  type DesignPosition,
  type GarmentSize,
  type KaosOnlyId,
} from './data/catalog';
import {
  createInitialKaosStock,
  createSessionCode,
  type CustomDesignPayload,
  type DesignSource,
  type OrderSummary,
} from './utils/vendingLogic';
import { KaosOnlyApp } from './components/KaosOnlyApp';
import { CustomDesignApp } from './components/CustomDesignApp';
import { BusinessShowcaseView } from './components/BusinessShowcaseView';
import { MobileSimModal } from './components/MobileSimModal';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderHistoryDrawer, type CompletedOrderItem } from './components/OrderHistoryDrawer';
import { MobileUploadScreen } from './components/MobileUploadScreen';

type ActiveAppMode = 'kaos-only' | 'custom-design' | 'business-profile';

const APP_MODES: { id: ActiveAppMode; label: string }[] = [
  { id: 'kaos-only', label: 'Aplikasi 1: Jual Kaos' },
  { id: 'custom-design', label: 'Aplikasi 2: Custom Design' },
  { id: 'business-profile', label: 'Profil & Data Usaha' },
];

function getUploadSessionFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const querySession = params.get('upload');
  if (querySession && querySession.trim().length >= 3) {
    return querySession.trim().toUpperCase();
  }
  if (window.location.hash.startsWith('#upload-')) {
    const hashSession = window.location.hash.replace('#upload-', '').trim();
    if (hashSession.length >= 3) {
      return hashSession.toUpperCase();
    }
  }
  return null;
}

function getInitialAppModeFromUrl(): ActiveAppMode {
  if (typeof window === 'undefined') return 'kaos-only';
  const params = new URLSearchParams(window.location.search);
  const appParam = params.get('app');
  if (appParam === '2') return 'custom-design';
  if (appParam === 'profil') return 'business-profile';
  return 'kaos-only';
}

export default function App() {
  const [uploadRouteSession, setUploadRouteSession] = useState<string | null>(() =>
    getUploadSessionFromUrl()
  );
  const [activeApp, setActiveApp] = useState<ActiveAppMode>(() => getInitialAppModeFromUrl());

  const [sessionId, setSessionId] = useState<string>(() => createSessionCode());
  const [stockByKaos, setStockByKaos] = useState<Record<KaosOnlyId, number>>(() =>
    createInitialKaosStock()
  );

  // Aplikasi 2 state (Designku + QR Customer)
  const [customColorId, setCustomColorId] = useState<ColorId>('white');
  const [customSize, setCustomSize] = useState<GarmentSize>('L');
  const [useOwnShirt, setUseOwnShirt] = useState<boolean>(false);
  const [designSource, setDesignSource] = useState<DesignSource>('preset');
  const [presetId, setPresetId] = useState<string>(PRESET_DESIGNS[0].id);
  const [customDesign, setCustomDesign] = useState<CustomDesignPayload | null>(null);
  const [designPos, setDesignPos] = useState<DesignPosition>('center');
  const [designScale, setDesignScale] = useState<number>(100);

  // Shared modals & history
  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [orders, setOrders] = useState<CompletedOrderItem[]>([]);

  const [checkoutState, setCheckoutState] = useState<{
    isOpen: boolean;
    startAtProcessing: boolean;
    isPlainKaosOrder: boolean;
    purchasedKaosId?: KaosOnlyId;
    purchasedQty?: number;
    summary: OrderSummary | null;
  }>({
    isOpen: false,
    startAtProcessing: false,
    isPlainKaosOrder: true,
    summary: null,
  });

  const uploadUrl = useMemo(() => {
    if (typeof window === 'undefined') return `https://bailey.local/?upload=${sessionId}`;
    return `${window.location.origin}/?upload=${sessionId}`;
  }, [sessionId]);

  const loadOrders = useCallback(async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.orders)) {
          setOrders(data.orders);
        }
      }
    } catch {
      // Ignore transient offline errors
    }
  }, []);

  useEffect(() => {
    if (!uploadRouteSession) {
      loadOrders();
    }
  }, [uploadRouteSession, loadOrders]);

  useEffect(() => {
    if (uploadRouteSession) return;

    let active = true;
    const channel = 'BroadcastChannel' in window ? new BroadcastChannel('kaosbox_upload') : null;

    if (channel) {
      channel.onmessage = (event) => {
        const msg = event.data;
        if (msg?.type === 'CUSTOMER_DESIGN_UPLOADED' && msg.sessionId === sessionId && msg.design) {
          setCustomDesign(msg.design);
          setDesignSource('custom');
        }
      };
    }

    const pollSessionDesign = async () => {
      try {
        const res = await fetch(`/api/sessions/${encodeURIComponent(sessionId)}/design`);
        if (!res.ok || !active) return;
        const data = await res.json();
        if (data.hasDesign && data.design) {
          setCustomDesign((prev) => {
            if (prev && prev.uploadedAt === data.design.uploadedAt) return prev;
            return data.design;
          });
          setDesignSource('custom');
        }
      } catch {
        // Ignore polling errors when offline
      }
    };

    const intervalId = window.setInterval(pollSessionDesign, 2500);
    return () => {
      active = false;
      window.clearInterval(intervalId);
      channel?.close();
    };
  }, [sessionId, uploadRouteSession]);

  const handleSwitchApp = (mode: ActiveAppMode) => {
    setActiveApp(mode);
    const params = new URLSearchParams(window.location.search);
    const appVal = mode === 'kaos-only' ? '1' : mode === 'custom-design' ? '2' : 'profil';
    params.set('app', appVal);
    window.history.replaceState({}, '', `${window.location.pathname}?${params.toString()}`);
  };

  const handleResetSession = () => {
    const oldSession = sessionId;
    const nextSession = createSessionCode();
    setSessionId(nextSession);
    setCustomColorId('white');
    setCustomSize('L');
    setUseOwnShirt(false);
    setDesignSource('preset');
    setPresetId(PRESET_DESIGNS[0].id);
    setCustomDesign(null);
    setDesignPos('center');
    setDesignScale(100);
    fetch(`/api/sessions/${encodeURIComponent(oldSession)}/design`, { method: 'DELETE' }).catch(
      () => undefined
    );
  };

  const handleClearCustomDesign = () => {
    setCustomDesign(null);
    setDesignSource('preset');
    fetch(`/api/sessions/${encodeURIComponent(sessionId)}/design`, { method: 'DELETE' }).catch(
      () => undefined
    );
  };

  const handleCompleteKaosOnlyPayment = (
    kaosId: KaosOnlyId,
    quantity: number,
    summary: OrderSummary
  ) => {
    setCheckoutState({
      isOpen: true,
      startAtProcessing: true,
      isPlainKaosOrder: true,
      purchasedKaosId: kaosId,
      purchasedQty: quantity,
      summary,
    });
  };

  const handleProceedCustomCheckout = (summary: OrderSummary) => {
    setCheckoutState({
      isOpen: true,
      startAtProcessing: false,
      isPlainKaosOrder: false,
      summary,
    });
  };

  const handleOrderCompleted = async () => {
    if (checkoutState.isPlainKaosOrder && checkoutState.purchasedKaosId) {
      const targetId = checkoutState.purchasedKaosId;
      const qty = checkoutState.purchasedQty ?? 1;
      setStockByKaos((prev) => ({
        ...prev,
        [targetId]: Math.max(0, (prev[targetId] ?? qty) - qty),
      }));
    }
    setCheckoutState((prev) => ({ ...prev, isOpen: false, summary: null }));
    await loadOrders();
    handleResetSession();
  };

  const handleSwitchToMobileUpload = () => {
    const nextUrl = `${window.location.pathname}?upload=${sessionId}`;
    window.history.pushState({}, '', nextUrl);
    setUploadRouteSession(sessionId);
  };

  const handleBackToKiosk = () => {
    const appParam = activeApp === 'kaos-only' ? '1' : activeApp === 'custom-design' ? '2' : 'profil';
    window.history.pushState({}, '', `${window.location.pathname}?app=${appParam}`);
    setUploadRouteSession(null);
  };

  if (uploadRouteSession) {
    return (
      <MotionConfig reducedMotion="user">
        <MobileUploadScreen sessionId={uploadRouteSession} onBackToKiosk={handleBackToKiosk} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#1D1D1F]">
        {/* Top Bar Contract: Strict 3-zone Liquid Glass header */}
        <header className="liquid-glass-header sticky top-0 z-30">
          <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-8 px-6">
            <a
              href="#workspace-top"
              className="font-display text-lg font-bold tracking-tight text-[#1D1D1F] whitespace-nowrap shrink-0"
            >
              BAILEY
            </a>

            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-7 text-xs font-medium text-[#6E6E73] md:flex"
            >
              <button
                type="button"
                onClick={() => handleSwitchApp('kaos-only')}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'kaos-only' ? 'font-semibold text-[#1D1D1F]' : 'hover:text-[#1D1D1F]'
                }`}
              >
                Jual Kaos
                {activeApp === 'kaos-only' && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#1D1D1F]"
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchApp('custom-design')}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'custom-design' ? 'font-semibold text-[#1D1D1F]' : 'hover:text-[#1D1D1F]'
                }`}
              >
                Custom Design
                {activeApp === 'custom-design' && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#1D1D1F]"
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSwitchApp('business-profile')}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  activeApp === 'business-profile'
                    ? 'font-semibold text-[#1D1D1F]'
                    : 'hover:text-[#1D1D1F]'
                }`}
              >
                Profil Usaha
                {activeApp === 'business-profile' && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-[#1D1D1F]"
                  />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  loadOrders();
                  setIsHistoryOpen(true);
                }}
                className="py-1 transition-colors hover:text-[#1D1D1F] whitespace-nowrap shrink-0"
              >
                Riwayat
              </button>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleResetSession}
                className="liquid-glass-card inline-flex items-center gap-1.5 rounded-full border border-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-black/15 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Mulai Ulang
              </motion.button>
            </div>
          </div>
        </header>

        <main id="workspace-top" className="mx-auto max-w-[1280px] px-4 py-7 sm:px-6 lg:py-9">
          {/* Editorial Workspace Header & Liquid Glass Switcher */}
          <div className="mb-8 flex flex-col justify-between gap-5 border-b border-black/[0.07] pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeApp}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h1 className="font-display text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-[32px] sm:leading-[1.15]">
                    {activeApp === 'kaos-only'
                      ? 'Vending Kaos Polos BAILEY'
                      : activeApp === 'custom-design'
                        ? 'Studio Kustomisasi & QR Customer'
                        : 'PT Bailey De Haine — Profil Mesin & Bisnis'}
                  </h1>
                  <p className="mt-1.5 text-sm text-[#6E6E73]">
                    {activeApp === 'kaos-only'
                      ? 'Pembelian kaos polos siap pakai dengan pilihan model, warna, ukuran, rentang harga Rp 50rb–Rp 90rb, dan pembayaran QRIS.'
                      : activeApp === 'custom-design'
                        ? 'Pilih koleksi Designku atau unggah desain sendiri melalui QR Code customer — siap cetak 5–10 menit tanpa MOQ.'
                        : 'Ringkasan unit mesin fisik, validasi 25 responden GOOTB, perhitungan TAM·SAM·SOM, dan Marketing Funnel Kelompok 4.'}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div
              role="tablist"
              aria-label="Pilih mode aplikasi BAILEY"
              className="liquid-glass-well inline-flex flex-wrap rounded-2xl p-1 shrink-0"
            >
              {APP_MODES.map((mode) => {
                const isSelected = activeApp === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSwitchApp(mode.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="workspace-mode-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                        className="liquid-glass-pill absolute inset-0 rounded-xl"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeApp === 'kaos-only' && (
              <motion.div
                key="app-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <KaosOnlyApp
                  sessionId={sessionId}
                  stockByKaos={stockByKaos}
                  onCompletePayment={handleCompleteKaosOnlyPayment}
                />
              </motion.div>
            )}

            {activeApp === 'custom-design' && (
              <motion.div
                key="app-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <CustomDesignApp
                  sessionId={sessionId}
                  uploadUrl={uploadUrl}
                  colorId={customColorId}
                  size={customSize}
                  useOwnShirt={useOwnShirt}
                  designSource={designSource}
                  presetId={presetId}
                  customDesign={customDesign}
                  designPos={designPos}
                  designScale={designScale}
                  onChangeColor={setCustomColorId}
                  onChangeSize={setCustomSize}
                  onChangeUseOwnShirt={setUseOwnShirt}
                  onSelectPreset={(id) => {
                    setDesignSource('preset');
                    setPresetId(id);
                  }}
                  onUseCustomDesign={() => setDesignSource('custom')}
                  onClearCustomDesign={handleClearCustomDesign}
                  onChangePos={setDesignPos}
                  onChangeScale={setDesignScale}
                  onOpenSimModal={() => setIsSimModalOpen(true)}
                  onOpenMobileUploadPage={handleSwitchToMobileUpload}
                  onProceedToCheckout={handleProceedCustomCheckout}
                />
              </motion.div>
            )}

            {activeApp === 'business-profile' && (
              <motion.div
                key="app-profil"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <BusinessShowcaseView
                  onTryApp1={() => handleSwitchApp('kaos-only')}
                  onTryApp2={() => handleSwitchApp('custom-design')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <MobileSimModal
          isOpen={isSimModalOpen}
          sessionId={sessionId}
          onClose={() => setIsSimModalOpen(false)}
          onDesignUploaded={(uploaded) => {
            setCustomDesign(uploaded);
            setDesignSource('custom');
          }}
        />

        {checkoutState.summary && (
          <CheckoutModal
            isOpen={checkoutState.isOpen}
            sessionId={sessionId}
            summary={checkoutState.summary}
            startAtProcessing={checkoutState.startAtProcessing}
            isPlainKaosOrder={checkoutState.isPlainKaosOrder}
            onClose={() => setCheckoutState((prev) => ({ ...prev, isOpen: false }))}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        <OrderHistoryDrawer
          isOpen={isHistoryOpen}
          orders={orders}
          onClose={() => setIsHistoryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
