import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { formatRupiah } from '../utils/vendingLogic';

export interface CompletedOrderItem {
  orderNumber: string;
  garmentName: string;
  colorName: string;
  size: string;
  designLabel: string;
  total: number;
  createdAt: number;
}

interface OrderHistoryDrawerProps {
  isOpen: boolean;
  orders: CompletedOrderItem[];
  onClose: () => void;
}

export function OrderHistoryDrawer({ isOpen, orders, onClose }: OrderHistoryDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/40"
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-drawer-title"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="liquid-glass-panel flex h-full w-full max-w-md flex-col rounded-l-3xl !bg-white/90 p-6 shadow-[-16px_0_48px_rgba(0,0,0,0.14)]"
          >
            <div className="mb-5 flex items-center justify-between border-b border-black/[0.08] pb-4">
              <div>
                <h2 id="history-drawer-title" className="font-display text-lg font-bold text-[#1D1D1F]">
                  Riwayat Transaksi Mesin
                </h2>
                <p className="text-xs text-[#6E6E73]">Daftar pesanan yang selesai dicetak</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup riwayat transaksi"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#6E6E73] transition-colors hover:bg-black/10 hover:text-[#1D1D1F]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              {orders.length === 0 ? (
                <div className="rounded-2xl bg-[#F5F5F7] p-6 text-center">
                  <p className="text-sm font-semibold text-[#1D1D1F]">Belum ada transaksi selesai</p>
                  <p className="mt-1 text-xs text-[#6E6E73]">
                    Pesanan yang sudah dibayar dan selesai dicetak akan muncul di sini.
                  </p>
                </div>
              ) : (
                orders.map((order) => (
                  <div
                    key={`${order.orderNumber}-${order.createdAt}`}
                    className="rounded-2xl bg-[#F5F5F7] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#6E6E73]">
                        {order.orderNumber}
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#1D1D1F]">
                        {formatRupiah(order.total)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-[#1D1D1F]">
                      {order.garmentName} · {order.colorName} · {order.size}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6E6E73]">Desain: {order.designLabel}</p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
