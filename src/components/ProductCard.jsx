import { Link } from "react-router"
import { CirclePlus, CircleMinus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-context"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ProductCard({ product }) {
  const { items, addItem, removeItem } = useCart()
  const qty = items.find((item) => item.id === product.id)?.qty || 0

  return (
    <Card className="relative w-full pt-0 bg-primary-background">
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="relative w-full h-100 object-cover"
        />
      </Link>

      <CardHeader>
        <CardAction />
        <Link to={`/product/${product.id}`}>
          <CardTitle className="text-cream-sm text-center my-4">
            {product.title}
          </CardTitle>
        </Link>

        <CardDescription className="text-cream-sm flex justify-between w-full items-center">
          <div className="flex flex-col items-start gap-3">
            <span>Price - {product.price}</span>

            <div className="flex items-center overflow-hidden">
              <span className="pr-2">Qty</span>
              <button onClick={() => removeItem(product.id)}>
                <CircleMinus />
              </button>
              <span className="px-3">{qty}</span>
              <button onClick={() => addItem(product, 1)}>
                <CirclePlus />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <span className="flex items-center gap-2">
              Size
              {product.size.map((s, index) => (
                <Badge key={index} variant="secondary">
                  {s}
                </Badge>
              ))}
            </span>

            <div className="flex items-center overflow-hidden gap-2">
              <span>Color</span>
              <div
                className="w-6 h-6 rounded-full border"
                style={{ backgroundColor: product.color || "#ccc" }}
              ></div>
            </div>
          </div>
        </CardDescription>
      </CardHeader>

      <CardFooter className="flex justify-center">
        <Button
          className="px-6 py-2 rounded-xl bg-third-background"
          onClick={() => addItem(product, 1)}
        >
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  )
}
