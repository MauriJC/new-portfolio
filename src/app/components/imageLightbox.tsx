'use client';

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useDialog } from '../utils/useDialog';

type ImageLightboxProps = {
  open: boolean;
  images: string[];
  index: number;
  label: string;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const controlClass =
  'pointer-events-auto z-10 grid h-11 w-11 place-items-center rounded bg-black/30 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

export default function ImageLightbox({
  open,
  images,
  index,
  label,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const reduce = useReducedMotion();
  const dialogRef = useDialog(open, onClose);
  const showNav = images.length > 1;
  const src = images[index];
  const positionLabel = `${label}, image ${index + 1} of ${images.length}`;

  useEffect(() => {
    if (!open || !showNav) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, showNav, onPrev, onNext]);

  if (typeof document === 'undefined' || !src) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
          initial={{ opacity: reduce ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={positionLabel}
            tabIndex={-1}
            className="pointer-events-none relative flex h-full w-full items-center justify-center outline-none"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" onClick={onClose} aria-label="Close" className={`${controlClass} absolute top-4 right-4`}>
              <X aria-hidden="true" />
            </button>
            {showNav && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous image"
                className={`${controlClass} absolute top-1/2 left-4 -translate-y-1/2`}
              >
                <ChevronLeft aria-hidden="true" />
              </button>
            )}
            <motion.img
              key={src}
              src={src}
              alt={positionLabel}
              className="pointer-events-auto max-h-[85svh] max-w-[92vw] rounded object-contain"
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduce ? 0 : 0.5 }}
            />
            {showNav && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next image"
                className={`${controlClass} absolute top-1/2 right-4 -translate-y-1/2`}
              >
                <ChevronRight aria-hidden="true" />
              </button>
            )}
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white">
              {index + 1} / {images.length}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
