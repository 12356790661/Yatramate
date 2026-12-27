"use client";

import { useEffect } from "react";
import { CheckCircle2, RotateCcw, X } from "lucide-react";

export default function ToastNotification({ toast, onDismiss, onUndo }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => {
      onDismiss();
    }, toast.undoAction ? 5500 : 3200);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md no-print"
    >
      <div className="flex items-center justify-between gap-3 rounded-2xl bg-navy-950 text-ivory-50 border border-gold-400/25 px-4 py-3 shadow-2xl shadow-navy-950/40 animate-fade-up">
        <div className="flex items-center gap-2.5 min-w-0">
          <CheckCircle2 className="h-4 w-4 text-gold-400 shrink-0" />
          <p className="text-sm font-medium truncate">{toast.message}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {toast.undoAction && (
            <button
              type="button"
              onClick={onUndo}
              className="inline-flex items-center gap-1 rounded-full bg-gold-500/20 hover:bg-gold-500/30 border border-gold-400/30 px-2.5 py-1 text-xs font-semibold text-gold-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Undo
            </button>
          )}
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 text-ivory-200/60 hover:text-ivory-50 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
