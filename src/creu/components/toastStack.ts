/* Wspólny stan stosu toastów — czysty moduł bez Reacta.
   Trzyma listę zamontowanych toastów z ich wysokościami, liczy każdemu pozycję
   (indeks od przodu, przesunięcie w rozwinięciu) i zarządza kontenerem w DOM.
   Komponenty <Toast> subskrybują go przez useSyncExternalStore. */

/** Widok jednego toastu — wszystko, co komponent musi wiedzieć o swoim miejscu w stosie. */
export interface ToastStackView {
  /** 0 = najnowszy, z przodu; każdy kolejny o 1 więcej. */
  index: number;
  /** Suma wysokości nowszych widocznych toastów, w px — przesunięcie w stanie rozwiniętym. */
  offset: number;
  /** Wysokość przedniego toastu, w px — do zwiniętej geometrii. */
  frontHeight: number;
  /** Czy toast stoi za przednim (ukrywa treść, dopóki stos jest zwinięty). */
  behind: boolean;
  /** Czy toast czeka za limitem (niewidoczny, poza nawigacją klawiaturą). */
  waiting: boolean;
  /** Pierwszy za limitem — w rozwiniętym stosie pokazuje się jako półprzejrzysta „chmura”,
      wskazówka, że za stosem stoją kolejne. Dalej liczy się jako czekający. */
  ghost: boolean;
}

interface ToastStackEntry {
  id: string;
  el: HTMLElement;
  height: number;
  limit: number;
  closing: boolean;
  dragging: boolean;
  /** Pozycja zapamiętana na moment rozpoczęcia wyjścia — animacja rusza z miejsca, w którym toast stał. */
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

/* useSyncExternalStore porównuje snapshot po referencji — ten sam widok zwracamy
   jako ten sam obiekt, żeby toast nie renderował się od nowa bez zmiany. */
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
  // Zamykane toasty nie liczą się do kolejności — reszta stosu przestawia się od razu,
  // a wychodzący toast animuje z zapamiętanej pozycji.
  const visible = state.entries.filter((entry) => !entry.closing).reverse();
  // Limit stosu bierzemy z najnowszego toastu — jest z przodu i decyduje, co widać.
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
      // Chmura to pierwszy toast za limitem — jego przesunięcie liczy się w tym samym rytmie,
      // więc gdy przednim toast zniknie, wsuwa się na miejsce pełnym toastem.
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

/* Kontener szukamy w DOM, a nie trzymamy wyłącznie w zmiennej — przetrwa HMR
   i nie powstaną duplikaty przy przeładowaniu modułu. */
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

/* Rozwinięcie stosu: najechanie myszą lub penem (sam dotyk nie daje hoveru — na dotyku
   stos rozwija się przez fokus, czyli stuknięcie w toast, i zwija po stuknięciu gdzie indziej)
   oraz fokus klawiatury w dowolnym toaście.
   AbortController trzymamy na elemencie kontenera — po HMR nowa instancja modułu
   potrafi zdjąć listenery starej i podpiąć własne. */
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
    // Fokus przeniesiony do innego toastu stosu nie zwija stosu.
    const next = event.relatedTarget as Node | null;
    if (next && node.contains(next)) return;
    state = { ...state, focused: false };
    update();
  }, options);
}

/* Wysokość toastu zmienia się z treścią (loading → wynik) i szerokością okna;
   observe'ujemy elementy, a nie okno — jeden ResizeObserver na cały stos. */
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

/** Rejestruje toast w stosie (na końcu = najnowszy) i zwraca funkcję wyrejestrowującą. */
function mount(id: string, el: HTMLElement, limit: number): () => void {
  observeHeight(el);
  state.entries = state.entries.filter((entry) => entry.id !== id);
  state.entries.push({ id, el, height: el.offsetHeight, limit, closing: false, dragging: false, frozen: null });
  update();
  return () => {
    resizeObserver?.unobserve(el);
    state.entries = state.entries.filter((entry) => entry.id !== id);
    if (state.entries.length === 0) {
      // Ostatni toast zniknął — stos wraca do stanu spoczynku.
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

/** Przeciąganie wstrzymuje licznik auchtozamykania (dotyk nie daje hoveru). */
function setDragging(id: string, dragging: boolean): void {
  const entry = state.entries.find((item) => item.id === id);
  if (!entry || entry.dragging === dragging) return;
  patchEntry(id, { dragging });
  update();
}

/** Przenosi fokus na sąsiedni widoczny toast — gdy zamykany toast właśnie ma fokus.
    Szukamy od zamykanego w stronę nowszych, potem starszych; czekające za limitem pomijamy (są inert). */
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
  /** Kontener stosu w DOM — tworzony przy pierwszym użyciu (cel portalu). */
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
