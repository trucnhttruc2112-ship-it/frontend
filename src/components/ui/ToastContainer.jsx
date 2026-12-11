import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const VARIANT_META = {
  success: {
    icon: CheckCircle2,
    border: 'border-[#38BDF8]/30',
    iconColor: 'text-[#38BDF8]',
  },
  warning: {
    icon: AlertTriangle,
    border: 'border-[#D4B483]/40',
    iconColor: 'text-[#D4B483]',
  },
  info: {
    icon: Info,
    border: 'border-white/15',
    iconColor: 'text-[#22D3EE]',
  },
};

export function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      aria-label="Thông báo hệ thống"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const meta = VARIANT_META[toast.variant] || VARIANT_META.info;
          const Icon = meta.icon;

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className={`pointer-events-auto glass-panel-strong rounded-xl px-4 py-3 shadow-2xl border ${meta.border} flex items-start gap-3`}
            >
              <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${meta.iconColor}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#F8FAFC] leading-snug">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Đóng thông báo"
                className="text-[#94A3B8] hover:text-[#F8FAFC] transition-colors p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
