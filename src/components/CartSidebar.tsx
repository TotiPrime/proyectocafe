import { CheckCircle2, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import CartItem from './CartItem'

function CartSidebar() {
  const { cart, total, totalItems, isCartOpen, closeCart, clearCart } = useCart()
  const [showSuccess, setShowSuccess] = useState(false)

  function finishOrder() {
    if (cart.length === 0) return
    setShowSuccess(true)
    clearCart()
    setTimeout(() => setShowSuccess(false), 2600)
  }

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      />

      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[390px] overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-300 ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Carrito de compras"
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-black text-coffee-800">🛒 Carrito</h2>
            <p className="mt-1 text-sm text-gray-500">{totalItems} producto(s) seleccionado(s)</p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full p-2 transition hover:bg-gray-100 hover:text-red-500"
            aria-label="Cerrar carrito"
          >
            <X />
          </button>
        </div>

        {showSuccess && (
          <div className="mb-5 flex items-center gap-3 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-700">
            <CheckCircle2 size={20} /> Pedido registrado correctamente.
          </div>
        )}

        <div className="space-y-5">
          {cart.length === 0 ? (
            <div className="rounded-3xl bg-coffee-50 p-8 text-center">
              <p className="text-5xl">☕</p>
              <h3 className="mt-4 text-xl font-bold text-coffee-800">Tu carrito está vacío</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600">
                Agrega un café o postre desde el menú para ver el total de tu compra.
              </p>
            </div>
          ) : (
            cart.map((item) => <CartItem key={item.id} item={item} />)
          )}
        </div>

        <div className="mt-10 rounded-3xl bg-coffee-50 p-5">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm text-gray-600">
            <span>Servicio</span>
            <span>$0.00</span>
          </div>
          <div className="my-4 h-px bg-coffee-800/10" />
          <div className="flex items-center justify-between text-2xl font-black text-coffee-800">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button
            type="button"
            onClick={finishOrder}
            disabled={cart.length === 0}
            className="mt-6 w-full rounded-full bg-coffee-800 py-4 font-bold text-white transition hover:bg-coffee-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Finalizar compra
          </button>
        </div>
      </aside>
    </>
  )
}

export default CartSidebar
