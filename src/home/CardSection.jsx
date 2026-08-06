import ProductCard from "@/components/ProductCard"
import { products } from "@/data/products"

export function CardSection() {
  return (
    <div>
      <div className="mx-auto my-10 w-1/3 text-center">
        <div className="mb-4 flex items-center justify-center">
          <div className="h-1 w-20 bg-brand-primary"></div>
          <span className="px-3 text-xl">Your Title</span>
          <div className="h-1 w-20 bg-brand-primary"></div>
        </div>

        <p className="text-sm">
          Lorem ipsum dolor sit amet consectetur. Pretium non vestibulum
          ullamcorper nibh ac in id. In ut proin potenti eros eget fusce varius
          quis.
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

export default CardSection
