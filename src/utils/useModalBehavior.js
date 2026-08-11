import { useEffect, useRef } from 'react';

/**
 * Shared behavior for modals and drawers:
 * - Escape closes
 * - Focus moves into the dialog on open and returns to the trigger on close
 * - Background scroll is locked while open
 *
 * Attach the returned ref to the dialog container (which should also carry
 * role="dialog" aria-modal="true").
 */
export default function useModalBehavior(isOpen, onClose) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement;
    const container = containerRef.current;

    if (container) {
      const firstFocusable = container.querySelector(
        'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      (firstFocusable || container).focus({ preventScroll: true });
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      // Minimal focus trap: keep Tab cycling inside the dialog
      if (e.key === 'Tab' && container) {
        const focusables = container.querySelectorAll(
          'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && previouslyFocused.focus) {
        previouslyFocused.focus({ preventScroll: true });
      }
    };
  }, [isOpen, onClose]);

  return containerRef;
}
