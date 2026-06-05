import ProductCard from './ProductCard'
import { products } from '../data/products'

interface ProductsProps {
  limit?: number
  title?: string
  subtitle?: string
}

function Products({
  limit,
  title = 'Nuestro Menú',
  subtitle = 'Cafés, bebidas frías y postres preparados con ingredientes seleccionados.',
}: ProductsProps) {
  const visibleProducts = limit ? products.slice(0, limit) : products

  return (
    <section className="bg-coffee-50 py-24">
      <div className="container-page">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-800">
            Productos destacados
          </span>
          <h2 className="text-4xl font-black text-coffee-800 sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-8 text-gray-600">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Products
