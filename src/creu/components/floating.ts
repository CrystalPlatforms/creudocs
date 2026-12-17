// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/* Internal utility for floating menus (DropdownMenu, Select, MultiSelect, Combobox,
   Autocomplete, DatePicker and its variants). The menu renders through a portal at
   <body> with position: fixed, so it floats over everything — including modal layers
   (Dialog/Drawer/Sheet sit at z-index 210, floating menus at 220) — instead of being
   clipped by a modal's scroll container. Coordinates are computed from the trigger's
   rect, the menu flips up when there is no room below, and it keeps following the
   trigger while a scroll container or the window moves. Not part of the public API. */

import { useCallback, useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';

/** Gap between the trigger and the menu — matches the old absolute layout (calc(100% + 6px)). */
const GAP = 6;

/** z-index for floating menus: above modal layers (210), below Toast (230) and CommandMenu (300). */
export const FLOATING_Z_INDEX = 220;

export interface FloatingMenuStyle {
  left: number;
  top: number;
  minWidth?: number;
}

export interface FloatingMenuOptions {
  /** "end" lines the menu's right edge up with the trigger's right edge. Defaults to "start". */
  align?: 'start' | 'end';
  /** Trigger width added to the menu's inline min-width (the old CSS was calc(100% + 48px)).
      0 keeps the menu's natural width. Defaults to 48. */
  minWidthExtra?: number;
}

export function useFloatingMenu(
  open: boolean,
  triggerRef: RefObject<HTMLElement | null>,
  menuRef: RefObject<HTMLElement | null>,
  { align = 'start', minWidthExtra = 48 }: FloatingMenuOptions = {},
): { style: FloatingMenuStyle | null; dropUp: boolean } {
  const [style, setStyle] = useState<FloatingMenuStyle | null>(null);
  const [dropUp, setDropUp] = useState(false);

  const update = useCallback(() => {
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (!trigger || !menu) return;
    const rect = trigger.getBoundingClientRect();
    const width = menu.offsetWidth;
    const height = menu.offsetHeight;
    // Same flip rule as the old absolute layout: no room below (plus a little slack),
    // more room above → open upward.
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const up = spaceBelow < height + 8 && spaceAbove > spaceBelow;
    const next: FloatingMenuStyle = {
      left: Math.max(
        8,
        Math.min(align === 'end' ? rect.right - width : rect.left, window.innerWidth - width - 8),
      ),
      top: up ? rect.top - height - GAP : rect.bottom + GAP,
    };
    if (minWidthExtra > 0) next.minWidth = rect.width + minWidthExtra;
    setDropUp((current) => (current === up ? current : up));
    setStyle((current) =>
      current != null
        && current.left === next.left
        && current.top === next.top
        && current.minWidth === next.minWidth
        ? current
        : next,
    );
  }, [align, minWidthExtra, menuRef, triggerRef]);

  useLayoutEffect(() => {
    if (!open) {
      setStyle(null);
      setDropUp(false);
      return undefined;
    }
    // Runs before paint on every open, so the first frame is already in place.
    update();
    // Follow the trigger: any scroll (capture catches nested scroll containers, e.g.
    // a dialog body), window resizes and menu size changes (filtering, fonts loading).
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => update());
    if (triggerRef.current) observer.observe(triggerRef.current);
    if (menuRef.current) observer.observe(menuRef.current);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [open, update, menuRef, triggerRef]);

  return { style, dropUp };
}

/** Shared outside-click check for floating menus: true when the pointer landed
    outside both the trigger (or its wrapper) and the portaled menu. */
export function isOutsideMenu(
  event: PointerEvent,
  triggerRef: RefObject<HTMLElement | null>,
  menuRef: RefObject<HTMLElement | null>,
): boolean {
  const target = event.target as Node;
  return !triggerRef.current?.contains(target) && !menuRef.current?.contains(target);
}

/** Escape/Tab handling for floating layers hosted inside a modal: the layer closes,
    and the event stops there — the dialog behind stays open. */
export function stopModalClose(event: { stopPropagation(): void }): void {
  event.stopPropagation();
}
