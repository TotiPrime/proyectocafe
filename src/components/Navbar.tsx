import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import CartButton from './CartButton'

const links = [
  { label: 'Inicio', to: '/' },
  { label: 'Menú', to: '/menu' },
  { label: 'Nosotros', to: '/about' },
  { label: 'Contacto', to: '/contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-4 py-2 transition ${
      isActive
        ? 'bg-white/15 text-yellow-300'
        : 'text-white hover:bg-white/10 hover:text-yellow-300'
    }`

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-coffee-800/95 text-white shadow-lg backdrop-blur">
      <nav className="container-page flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-2xl font-black tracking-tight">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-yellow-600 text-xl shadow">
            ☕
          </span>
          <span>CoffeeShop</span>
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={linkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <CartButton />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="rounded-xl bg-white/10 p-3 transition hover:bg-white/20 md:hidden"
          aria-label="Abrir menú móvil"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-coffee-800 px-5 py-5 md:hidden">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 ${
                      isActive ? 'bg-white/15 text-yellow-300' : 'hover:bg-white/10'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-end">
            <CartButton />
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
