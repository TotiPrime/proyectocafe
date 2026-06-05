import { ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'

function CartButton() {
  const { toggleCart, totalItems } = useCart()

  return (
    <button
      type="button"
      onClick={toggleCart}
      className="relative rounded-full bg-yellow-600 p-3 text-white transition hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/30"
      aria-label="Abrir carrito"
    >
      <ShoppingCart size={22} />
      {totalItems > 0 && (
        <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white shadow">
          {totalItems}
        </span>
      )}
    </button>
  )
}

export default CartButton
