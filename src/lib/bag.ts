import { useSyncExternalStore } from "react";
import { MAX_QUANTITY, purchaseLimit, type Product } from "@/lib/product";

/** Only ids, sizes and counts are stored. Names, prices and stock come from the database. */
export type BagLine = { id: string; size?: string; quantity: number };

const KEY = "storefront.bag";

type State = { lines: BagLine[]; open: boolean };

const empty: State = { lines: [], open: false };
let state = empty;
let loaded = false;
const listeners = new Set<() => void>();

/** Storage can hold anything: keep only well-formed lines. `reconcile` checks them against stock. */
function isLine(value: unknown): value is BagLine {
  if (typeof value !== "object" || value === null) return false;
  const { id, size, quantity } = value as Partial<BagLine>;
  if (typeof id !== "string" || !/^[a-z0-9-]{1,80}$/.test(id)) return false;
  if (size !== undefined && typeof size !== "string") return false;
  return Number.isInteger(quantity) && quantity! >= 1 && quantity! <= MAX_QUANTITY;
}

function read(): BagLine[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(stored) ? stored.filter(isLine) : [];
  } catch {
    return [];
  }
}

function snapshot() {
  if (!loaded) {
    loaded = true;
    state = { ...state, lines: read() };
  }
  return state;
}

function update(next: Partial<State>) {
  state = { ...snapshot(), ...next };
  if (next.lines) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next.lines));
    } catch {
      // Private mode or full storage: the bag still works until the page reloads.
    }
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keeps two open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return;
    state = { ...state, lines: read() };
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Empty while rendering on the server, then filled in the browser. */
export const useBag = () => useSyncExternalStore(subscribe, snapshot, () => empty);

export const openBag = () => update({ open: true });
export const closeBag = () => update({ open: false });

const same = (line: BagLine, id: string, size?: string) => line.id === id && line.size === size;

const quantityOf = (lines: BagLine[], id: string) =>
  lines.reduce((total, line) => (line.id === id ? total + line.quantity : total), 0);

/** Returns false when the bag already holds `limit` of this product. */
export function addToBag(id: string, size: string | undefined, limit: number) {
  const { lines } = snapshot();
  if (quantityOf(lines, id) >= limit) return false;
  const existing = lines.find((line) => same(line, id, size));
  update({
    lines: existing
      ? lines.map((line) => (line === existing ? { ...line, quantity: line.quantity + 1 } : line))
      : [...lines, { id, size, quantity: 1 }],
  });
  return true;
}

/** A quantity of 0 removes the line. */
export function setQuantity(id: string, size: string | undefined, quantity: number) {
  const next = Math.min(Math.max(quantity, 0), MAX_QUANTITY);
  update({
    lines: snapshot()
      .lines.map((line) => (same(line, id, size) ? { ...line, quantity: next } : line))
      .filter((line) => line.quantity > 0),
  });
}

/**
 * Brings the bag in line with the database: drops products that are gone, sold
 * out or in a size not sold, and trims to stock. Only touches the ids asked for.
 * Returns true when something changed.
 */
export function reconcile(ids: string[], found: Product[]) {
  const byId = new Map(found.map((product) => [product.id, product]));
  const taken = new Map<string, number>();
  let changed = false;

  const lines = snapshot().lines.flatMap((line) => {
    if (!ids.includes(line.id)) return [line];
    const product = byId.get(line.id);
    const sizeSold = product?.sizes ? product.sizes.includes(line.size!) : line.size === undefined;
    const left = product && sizeSold ? purchaseLimit(product.stock) - (taken.get(line.id) ?? 0) : 0;
    const quantity = Math.min(line.quantity, left);
    if (quantity !== line.quantity) changed = true;
    if (quantity <= 0) return [];
    taken.set(line.id, (taken.get(line.id) ?? 0) + quantity);
    return [{ ...line, quantity }];
  });

  if (changed) update({ lines });
  return changed;
}

export const countItems = (lines: BagLine[]) => lines.reduce((total, line) => total + line.quantity, 0);
