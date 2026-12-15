"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { TextLink } from "@/components/ui/text-link";
import { closeBag, countItems, reconcile, setQuantity, useBag } from "@/lib/bag";
import { formatPrice, purchaseLimit, type Product } from "@/lib/product";

const step = "flex size-tap cursor-pointer items-center justify-center disabled:cursor-default disabled:text-muted disabled:opacity-40";

export function BagDrawer() {
  const { lines, open } = useBag();
  const [message, setMessage] = useState("");
  const count = countItems(lines);
  const [products, setProducts] = useState(new Map<string, Product>());
  const [failed, setFailed] = useState(false);
  const [adjusted, setAdjusted] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const ids = [...new Set(lines.map((line) => line.id))].sort().join(",");

  // Asked again each time the bag opens, so price and stock are current.
  useEffect(() => {
    if (!open || !ids) return;
    const request = new AbortController();
    fetch(`/api/products?ids=${ids}`, { signal: request.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return response.json() as Promise<Product[]>;
      })
      .then((found) => {
        setFailed(false);
        setProducts(new Map(found.map((product) => [product.id, product])));
        if (reconcile(ids.split(","), found)) setAdjusted(true);
      })
      .catch(() => {
        if (!request.signal.aborted) setFailed(true);
      });
    return () => request.abort();
  }, [open, ids, attempt]);

  const ready = lines.every((line) => products.has(line.id));
  const total = lines.reduce((sum, line) => sum + (products.get(line.id)?.price ?? 0) * line.quantity, 0);
  const close = () => {
    setMessage("");
    setAdjusted(false);
    closeBag();
  };

  return (
    <Drawer open={open} onClose={close} label="Bag" title={<h2>Your bag{count > 0 && ` (${count})`}</h2>}>
      {adjusted && (
        <p role="status" className="type-small border-t bg-surface px-gutter py-3">
          Your bag was updated because stock changed.
        </p>
      )}
      {lines.length === 0 ? (
        <div className="flex flex-col items-start gap-4 px-gutter py-6">
          <p className="type-lead">Your bag is empty.</p>
          <TextLink href="/#new-in" onClick={close}>See what is new</TextLink>
        </div>
      ) : failed ? (
        <div role="alert" className="flex flex-col items-start gap-4 px-gutter py-6">
          <p className="type-lead">We could not load your bag.</p>
          <button type="button" className="link type-small min-h-tap" onClick={() => setAttempt(attempt + 1)}>
            Try again
          </button>
        </div>
      ) : !ready ? (
        <p role="status" className="type-lead px-gutter py-6">Loading your bag…</p>
      ) : (
        <>
          <ul className="flex-1 overflow-y-auto px-gutter">
            {lines.map((line) => {
              const product = products.get(line.id);
              if (!product) return null;
              const inBag = lines.reduce((sum, other) => (other.id === line.id ? sum + other.quantity : sum), 0);
              const name = line.size ? `${product.name}, size ${line.size}` : product.name;
              return (
                <li key={`${line.id}-${line.size ?? ""}`} className="flex gap-4 border-t py-4">
                  <div className="relative aspect-[3/4] w-24 shrink-0 self-start bg-surface">
                    <Image src={product.image.src} alt="" fill sizes="6rem" className="object-cover" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <Link href={`/products/${product.id}`} onClick={close} className="type-lead link-nav self-start">
                      {product.name}
                    </Link>
                    {line.size && <p className="type-small text-muted">Size {line.size}</p>}
                    <p className="type-price">{formatPrice(product.price * line.quantity)}</p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                      <div className="flex items-center border">
                        <button type="button" className={step} disabled={line.quantity === 1} aria-label={`One fewer ${name}`} onClick={() => setQuantity(line.id, line.size, line.quantity - 1)}>
                          −
                        </button>
                        <span className="type-price w-6 text-center" aria-live="polite">{line.quantity}</span>
                        <button type="button" className={step} disabled={inBag >= purchaseLimit(product.stock)} aria-label={`One more ${name}`} onClick={() => setQuantity(line.id, line.size, line.quantity + 1)}>
                          +
                        </button>
                      </div>
                      <button type="button" className="link type-small min-h-tap" aria-label={`Remove ${name}`} onClick={() => setQuantity(line.id, line.size, 0)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 flex-col gap-3 border-t px-gutter py-4">
            <p className="type-price flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </p>
            <Button block onClick={() => setMessage("This is a sample store, so there is no checkout.")}>
              Checkout
            </Button>
            <p role="status" className="type-small min-h-5">{message}</p>
          </div>
        </>
      )}
    </Drawer>
  );
}
