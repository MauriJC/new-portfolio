'use client';

import { useEffect, useRef } from 'react';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

type DialogEntry = {
  id: number;
  getContainer: () => HTMLElement | null;
};

const stack: DialogEntry[] = [];
let nextDialogId = 0;

export function useDialog(open: boolean, onClose: () => void) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const id = ++nextDialogId;
    const entry: DialogEntry = {
      id,
      getContainer: () => containerRef.current,
    };
    stack.push(entry);
    containerRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      const top = stack[stack.length - 1];
      if (!top || top.id !== id) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const container = top.getContainer();
      if (!container) return;

      const items = [...container.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === container)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      const index = stack.findIndex((item) => item.id === id);
      if (index >= 0) stack.splice(index, 1);
      previouslyFocused?.focus?.();
    };
  }, [open]);

  return containerRef;
}
