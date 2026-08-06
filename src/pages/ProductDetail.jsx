import { useState } from "react"
import { Link, useParams } from "react-router"
import { ArrowLeft, CircleMinus, CirclePlus, ShoppingCart } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-context"
import { products } from "@/data/products"

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find((p) => p.id === Number(id))
  const [qty, setQty] = useState(1)
  const { addItem } = useCart()

  if (!product) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <h2 className="text-xl">Product not found</h2>
        <p className="text-xs text-muted-foreground">
          The product you are looking for does not exist.
        </p>
        <Button asChild className="rounded-xl bg-brand-primary text-brand-cream">
          <Link to="/shop">Back to Shop</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid gap-10 py-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-card">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            {product.category}
          </span>
          <h1 className="mt-2 text-xl">{product.name}</h1>
        </div>

        <p className="text-2xl font-semibold text-brand-text-primary">
          {product.price}
        </p>

        <p className="text-[15px] leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Size
          </span>
          <div className="flex flex-wrap gap-2">
            {product.size.map((size, index) => (
              <Badge key={index} variant="secondary">
                {size}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-xs uppercase tracking-wider text-muted-foreground">
            Color
          </span>
          <div className="flex items-center gap-2">
            <div
              className="h-8 w-8 rounded-full border"
              style={{ backgroundColor: product.color || "#ccc" }}
            ></div>
            <span className="text-[15px] text-brand-text-primary">
              {product.color}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-border px-4 py-2">
            <button
              aria-label="Decrease quantity"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              <CircleMinus className="size-5" />
            </button>
            <span className="w-6 text-center font-medium">{qty}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => setQty((q) => q + 1)}
            >
              <CirclePlus className="size-5" />
            </button>
          </div>

          <Button
            className="rounded-xl bg-brand-primary px-6 py-3 text-brand-cream"
            onClick={() => addItem(product, qty)}
          >
            <ShoppingCart className="size-4" />
            Add to Cart
          </Button>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-brand-text-primary"
        >
          <ArrowLeft className="size-4" />
          Back to shop
        </Link>
      </div>
    </div>
  )
}
