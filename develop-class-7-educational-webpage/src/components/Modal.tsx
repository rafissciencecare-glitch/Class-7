import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  label: string;
  className?: string;
  closeClassName?: string;
  hideClose?: boolean;
};

export function Modal({
  open,
  onClose,
  children,
  label,
  className,
  closeClassName,
  hideClose = false,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[120] flex items-start justify-center overflow-y-auto bg-[#021316]/85 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn("relative w-full animate-in fade-in zoom-in-95 duration-200 focus:outline-none", className)}
      >
        {children}
        {!hideClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className={cn(
              "absolute right-2.5 top-2.5 z-[60] grid size-10 cursor-pointer place-items-center rounded-full bg-petrol-deep/85 text-cream ring-1 ring-copper/30 transition hover:bg-petrol-deep",
              closeClassName,
            )}
          >
            <X size={19} />
          </button>
        )}
      </div>
    </div>,
    document.body,
  );
}
