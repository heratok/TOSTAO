"use client";

import { memo, ReactNode, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizeStyles = {
  sm: "max-w-md",
  md: "max-w-xl",
  lg: "max-w-3xl",
};

const ModalContent = memo(
  ({ isOpen, onClose, title, children, size = "md" }: ModalProps) => {
    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }

      return () => {
        document.body.style.overflow = "unset";
      };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
      <div
        className="fixed inset-0 z-[9999] flex items-start sm:items-center justify-center p-4"
        style={{ isolation: "isolate" }}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
          onClick={onClose}
          style={{ zIndex: 1 }}
        />

        {/* Modal */}
        <div
          className={`
            relative w-full ${sizeStyles[size]}
            max-h-[calc(100vh-2rem)] sm:max-h-[85vh]
            flex flex-col
            bg-white dark:bg-[#1a1a25] 
            rounded-2xl shadow-2xl 
            border border-gray-200 dark:border-white/10
            animate-in zoom-in-95 slide-in-from-bottom-4 duration-200
          `}
          style={{ zIndex: 2 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex-shrink-0 flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-white/10">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white font-heading pr-4">
              {title}
            </h3>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Cerrar modal"
            >
              <X size={24} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    );
  },
);

ModalContent.displayName = "ModalContent";

export const Modal = memo((props: ModalProps) => {
  // Use portal to render at body level
  if (typeof window === "undefined") return null;

  return createPortal(<ModalContent {...props} />, document.body);
});

Modal.displayName = "Modal";
