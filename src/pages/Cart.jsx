import { Link } from "react-router"
import { CircleMinus, CirclePlus, ShoppingCart, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-context"

export default function CartPage() {
  const { items, count, total, updateQty, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <ShoppingCart className="size-12 text-brand-text-primary" />
        <h2 className="text-xl">Your cart is empty</h2>
        <p className="text-xs text-muted-foreground">
          Looks like you have not added anything yet.
        </p>
        <Button asChild className="rounded-xl bg-brand-primary text-brand-cream">
          <Link to="/shop">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="py-10">
      <h2 className="mb-8 text-xl">
        Your Cart ({count} {count === 1 ? "item" : "items"})
      </h2>

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-foreground/10"
          >
            <Link to={`/product/${item.id}`} className="shrink-0">
              <img
                src={item.image}
                alt={item.title}
                className="h-20 w-20 rounded-lg object-cover"
              />
            </Link>

            <div className="min-w-0 flex-1">
              <Link to={`/product/${item.id}`}>
                <p className="text-[15px] font-semibold text-brand-text-primary">
                  {item.name}
                </p>
              </Link>
              <p className="text-xs text-muted-foreground">{item.price}</p>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-border px-3 py-1.5">
              <button
                aria-label="Decrease quantity"
                onClick={() => updateQty(item.id, item.qty - 1)}
              >
                <CircleMinus className="size-4" />
              </button>
              <span className="w-5 text-center text-[15px] font-medium">
                {item.qty}
              </span>
              <button
                aria-label="Increase quantity"
                onClick={() => updateQty(item.id, item.qty + 1)}
              >
                <CirclePlus className="size-4" />
              </button>
            </div>

            <p className="w-20 text-right text-[15px] font-semibold text-brand-text-primary">
              $
              {(item.qty * parseFloat(item.price.replace("$", ""))).toFixed(2)}
            </p>

            <button
              aria-label={`Remove ${item.name}`}
              onClick={() => removeItem(item.id)}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <div className="w-full rounded-2xl bg-card p-6 ring-1 ring-foreground/10 md:w-80">
          <div className="mb-2 flex justify-between text-[15px]">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold text-brand-text-primary">
              ${total.toFixed(2)}
            </span>
          </div>
          <div className="mb-4 flex justify-between text-[15px]">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-brand-text-primary">Free</span>
          </div>
          <div className="mb-6 flex justify-between border-t border-border pt-4 text-base font-semibold">
            <span className="text-brand-text-primary">Total</span>
            <span className="text-brand-text-primary">${total.toFixed(2)}</span>
          </div>
          <Button className="w-full rounded-xl bg-brand-primary text-brand-cream">
            Checkout
          </Button>
        </div>
      </div>
    </div>
  )
}
