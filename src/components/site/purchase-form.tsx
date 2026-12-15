"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { addToBag, openBag } from "@/lib/bag";
import { MAX_QUANTITY, purchaseLimit } from "@/lib/product";

/** Size choice and the main action. */
export function PurchaseForm({ productId, sizes, stock }: { productId: string; sizes?: string[]; stock: number }) {
  const [message, setMessage] = useState("");
  const root = useRef<HTMLDivElement>(null);

  function add() {
    const size = root.current?.querySelector<HTMLInputElement>('input[name="size"]:checked')?.value;
    if (sizes && !size) return setMessage("Choose a size first.");
    const limit = purchaseLimit(stock);
    if (!addToBag(productId, size, limit)) {
      return setMessage(limit < MAX_QUANTITY ? `Only ${limit} in stock.` : `You can have up to ${limit} of each.`);
    }
    setMessage("");
    openBag();
  }

  // Deliberately not a <form>: a click before the script loads must not reload the page.
  return (
    <div ref={root} className="flex flex-col gap-4">
      {sizes && stock > 0 && (
        <fieldset onChange={() => setMessage("")}>
          <legend className="type-small mb-2">Size (EU)</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <label key={size} className="relative">
                <input type="radio" name="size" value={size} className="peer absolute inset-0 cursor-pointer opacity-0" />
                <span className="type-small pointer-events-none flex size-tap items-center justify-center border peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                  {size}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <Button block onClick={add} disabled={stock === 0}>
        {stock === 0 ? "Sold out" : "Add to bag"}
      </Button>
      <p role="status" className="type-small min-h-5">
        {message}
      </p>
    </div>
  );
}
