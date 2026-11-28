/**
 * Callback ref ustawiający atrybut `inert` bezpośrednio w DOM — wewnętrzny, nie publiczne API.
 * Jedyny zapis czysty w React 18 i 19 jednocześnie: React 18 nie zna `inert` i gasi
 * wartość boolean, a React 19 czyta pusty string jako false (i ostrzega przy stringach).
 * Ref-callback działa w commicie, przed malowaniem, więc zamknięta treść nie jest
 * klikalna ani fokusowalna nawet w klatce przejścia.
 */
export const inertRef =
  (inert: boolean) =>
  (node: HTMLElement | null): void => {
    if (node) node.toggleAttribute('inert', inert);
  };
