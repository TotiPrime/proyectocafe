import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import type { Product } from '../data/products'

interface Props {
  product: Product
}

function ProductCard({ product }: Props) {
  const { addToCart } = useCart()

  return (
    <article className="group overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-coffee-800/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-coffee-800 backdrop-blur">
          {product.category}
        </div>
        {product.badge && (
          <div className="absolute right-4 top-4 rounded-full bg-yellow-500 px-3 py-1 text-xs font-bold text-white shadow">
            {product.badge}
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="mb-2 text-2xl font-black text-coffee-800">{product.name}</h3>
        <p className="mb-6 min-h-12 text-sm leading-6 text-gray-600">{product.description}</p>

        <div className="flex items-center justify-between gap-4">
          <span className="text-2xl font-black text-yellow-700">${product.price.toFixed(2)}</span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-2 rounded-full bg-coffee-800 px-5 py-3 font-semibold text-white transition hover:bg-coffee-700 focus:outline-none focus:ring-4 focus:ring-coffee-800/20"
          >
            <Plus size={18} />
            Agregar
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
