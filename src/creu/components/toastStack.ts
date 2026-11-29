// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs

/* Shared toast stack state — a plain module with no React in it.
   Keeps the list of mounted toasts with their heights, computes each one's position
   (index from the front, offset in the expanded state) and manages the DOM container.
   <Toast> components subscribe to it through useSyncExternalStore. */

/** View of a single toast — everything the component needs to know about its place in the stack. */
export interface ToastStackView {
  /** 0 = newest, at the front; each further one is one more. */
  index: number;
  /** Sum of the heights of newer visible toasts, in px — offset in the expanded state. */
  offset: number;
  /** Height of the front toast, in px — used for the collapsed geometry. */
  frontHeight: number;
  /** Whether the toast sits behind the front one (hides its content while the stack is collapsed). */
  behind: boolean;
  /** Whether the toast is waiting beyond the limit (invisible, out of keyboard navigation). */
  waiting: boolean;
  /** First past the limit — in an expanded stack it shows as a translucent "cloud",
      a hint that more toasts stand behind the stack. It still counts as waiting. */
  ghost: boolean;
}

interface ToastStackEntry {
  id: string;
  el: HTMLElement;
  height: number;
  limit: number;
  closing: boolean;
  dragging: boolean;
  /** Position captured when the exit starts — the animation moves off from where the toast stood. */
  frozen: ToastStackView | null;
}

interface ToastStackState {
  entries: ToastStackEntry[];
  hovered: boolean;
  focused: boolean;
}

export const TOAST_DEFAULT_LIMIT = 3;

const FALLBACK_VIEW: ToastStackView = Object.freeze({
  index: 0,
  offset: 0,
  frontHeight: 0,
  behind: false,
  waiting: false,
  ghost: false,
});

type Listener = () => void;

let state: ToastStackState = { entries: [], hovered: false, focused: false };
let views = new Map<string, ToastStackView>();
let paused = false;
const listeners = new Set<Listener>();
let container: HTMLElement | null = null;
let resizeObserver: ResizeObserver | null = null;

/* useSyncExternalStore compares snapshots by reference — we return an unchanged view
   as the same object so a toast doesn't re-render when nothing changed. */
function sameView(a: ToastStackView | undefined, b: ToastStackView): ToastStackView {
  if (
    a
    && a.index === b.index
    && a.offset === b.offset
    && a.frontHeight === b.frontHeight
    && a.behind === b.behind
    && a.waiting === b.waiting
    && a.ghost === b.ghost
  ) {
    return a;
  }
  return b;
}

function update(): void {
  const node = getContainer();
  attachContainerListeners(node);

  const nextViews = new Map<string, ToastStackView>();
  // Closing toasts don't count toward the order — the rest of the stack reflows right away,
  // while the exiting toast animates from its captured position.
  const visible = state.entries.filter((entry) => !entry.closing).reverse();
  // The stack limit comes from the newest toast — it sits at the front and decides what is visible.
  const limit = Math.max(1, visible[0]?.limit ?? TOAST_DEFAULT_LIMIT);
  const frontHeight = visible[0]?.height ?? 0;
  let offset = 0;

  visible.forEach((entry, position) => {
    nextViews.set(entry.id, sameView(views.get(entry.id), {
      index: position,
      offset,
      frontHeight,
      behind: position > 0,
      waiting: position >= limit,
      // The cloud is the first toast past the limit — its offset advances at the same pace,
      // so when the front toast disappears it slides into place as a full toast.
      ghost: position === limit,
    }));
    offset += entry.height;
  });
  for (const entry of state.entries) {
    if (entry.closing) nextViews.set(entry.id, entry.frozen ?? FALLBACK_VIEW);
  }

  views = nextViews;
  paused = state.hovered || state.focused || state.entries.some((entry) => entry.dragging);
  node.toggleAttribute('data-expanded', state.hovered || state.focused);
  notify();
}

function notify(): void {
  listeners.forEach((listener) => listener());
}

/* We look the container up in the DOM instead of keeping it only in a variable —
   it survives HMR and no duplicates appear on module reload. */
function getContainer(): HTMLElement {
  if (container?.isConnected) return container;
  const existing = document.querySelector<HTMLElement>('.creu-toast-stack');
  if (existing) {
    container = existing;
    return existing;
  }
  const created = document.createElement('div');
  created.className = 'creu-toast-stack';
  document.body.appendChild(created);
  container = created;
  return created;
}

/* Stack expansion: hovering with a mouse or pen (touch alone produces no hover — on touch
   the stack expands via focus, i.e. tapping a toast, and collapses after tapping elsewhere)
   plus keyboard focus on any toast.
   The AbortController is kept on the container element — after HMR a new module instance
   can remove the old instance's listeners and attach its own. */
type BoundContainer = HTMLElement & { __creuToastStackAbort?: AbortController };
let boundContainer: HTMLElement | null = null;

function attachContainerListeners(node: HTMLElement): void {
  if (boundContainer === node) return;
  (node as BoundContainer).__creuToastStackAbort?.abort();
  const controller = new AbortController();
  (node as BoundContainer).__creuToastStackAbort = controller;
  boundContainer = node;
  const options = { signal: controller.signal };

  node.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    state = { ...state, hovered: true };
    update();
  }, options);
  node.addEventListener('pointerleave', () => {
    state = { ...state, hovered: false };
    update();
  }, options);
  node.addEventListener('focusin', () => {
    state = { ...state, focused: true };
    update();
  }, options);
  node.addEventListener('focusout', (event) => {
    // Focus moved to another toast of the stack doesn't collapse the stack.
    const next = event.relatedTarget as Node | null;
    if (next && node.contains(next)) return;
    state = { ...state, focused: false };
    update();
  }, options);
}

/* A toast's height changes with its content (loading → result) and the window width;
   we observe the elements, not the window — one ResizeObserver for the whole stack. */
function observeHeight(el: HTMLElement): void {
  if (!resizeObserver) {
    resizeObserver = new ResizeObserver((observations) => {
      let changed = false;
      for (const observation of observations) {
        const entry = state.entries.find((item) => item.el === observation.target);
        if (!entry || entry.closing) continue;
        const height = entry.el.offsetHeight;
        if (height !== entry.height) {
          patchEntry(entry.id, { height });
          changed = true;
        }
      }
      if (changed) update();
    });
  }
  resizeObserver.observe(el);
}

function patchEntry(id: string, patch: Partial<Omit<ToastStackEntry, 'id'>>): ToastStackEntry | null {
  const index = state.entries.findIndex((entry) => entry.id === id);
  if (index === -1) return null;
  state.entries[index] = { ...state.entries[index], ...patch };
  return state.entries[index];
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getView(id: string): ToastStackView {
  return views.get(id) ?? FALLBACK_VIEW;
}

function isPaused(): boolean {
  return paused;
}

/** Registers a toast in the stack (at the end = newest) and returns an unregister function. */
function mount(id: string, el: HTMLElement, limit: number): () => void {
  observeHeight(el);
  state.entries = state.entries.filter((entry) => entry.id !== id);
  state.entries.push({ id, el, height: el.offsetHeight, limit, closing: false, dragging: false, frozen: null });
  update();
  return () => {
    resizeObserver?.unobserve(el);
    state.entries = state.entries.filter((entry) => entry.id !== id);
    if (state.entries.length === 0) {
      // The last toast is gone — the stack returns to its resting state.
      state = { entries: [], hovered: false, focused: false };
    }
    update();
  };
}

function setLimit(id: string, limit: number): void {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry || entry.limit === limit) return;
  patchEntry(id, { limit });
  update();
}

function setClosing(id: string, closing: boolean): void {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry || entry.closing === closing) return;
  patchEntry(id, { closing, frozen: closing ? (views.get(id) ?? null) : null });
  update();
}

/** Dragging pauses the auto-close counter (touch produces no hover). */
function setDragging(id: string, dragging: boolean): void {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry || entry.dragging === dragging) return;
  patchEntry(id, { dragging });
  update();
}

/** Moves focus to a neighboring visible toast — for when the closing toast is the one focused.
    We search from the closing one toward newer toasts, then older ones; toasts waiting past
    the limit are skipped (they are inert). */
function focusNeighbor(id: string): void {
  const index = state.entries.findIndex((entry) => entry.id === id);
  if (index === -1) return;
  const candidates = [
    ...state.entries.slice(index + 1),
    ...state.entries.slice(0, index).reverse(),
  ];
  for (const entry of candidates) {
    if (entry.closing) continue;
    const view = views.get(entry.id);
    if (!view || view.waiting) continue;
    entry.el.focus({ preventScroll: true });
    return;
  }
}

export const toastStack = {
  /** The stack's container in the DOM — created on first use (portal target). */
  getContainer,
  subscribe,
  getView,
  isPaused,
  mount,
  setLimit,
  setClosing,
  setDragging,
  focusNeighbor,
};
