import { Trash2 } from 'lucide-react'
import { useCart, type CartItem as Item } from '../context/CartContext'

interface Props {
  item: Item
}

function CartItem({ item }: Props) {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart()

  return (
    <div className="flex gap-4 border-b border-gray-100 pb-5">
      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-bold text-coffee-800">{item.name}</h3>
        <p className="mt-1 text-sm text-gray-500">${item.price.toFixed(2)} c/u</p>

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => decreaseQuantity(item.id)}
            className="grid h-8 w-8 place-items-center rounded-full bg-gray-100 font-bold transition hover:bg-gray-200"
            aria-label="Disminuir cantidad"
          >
            -
          </button>
          <span className="w-6 text-center font-bold">{item.quantity}</span>
          <button
            type="button"
            onClick={() => increaseQuantity(item.id)}
            className="grid h-8 w-8 place-items-center rounded-full bg-gray-100 font-bold transition hover:bg-gray-200"
            aria-label="Aumentar cantidad"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <button
          type="button"
          onClick={() => removeFromCart(item.id)}
          className="rounded-full p-2 text-red-500 transition hover:bg-red-50"
          aria-label="Eliminar producto"
        >
          <Trash2 size={18} />
        </button>
        <strong className="text-coffee-800">${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    </div>
  )
}

export default CartItem
