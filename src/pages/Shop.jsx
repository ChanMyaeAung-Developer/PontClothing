import ProductCard from "@/components/ProductCard"
import { products } from "@/data/products"

export default function ShopPage() {
  return (
    <div className="py-10">
      <div className="mx-auto mb-12 max-w-md text-center">
        <h2 className="text-xl">Shop</h2>
        <p className="mt-3 text-xs text-muted-foreground">
          Browse our latest arrivals. Every piece is made from premium fabrics and
          finished with care.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-15 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
