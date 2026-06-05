import { Coffee, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-coffee-900 py-14 text-white">
      <div className="container-page grid gap-10 md:grid-cols-3">
        <div>
          <div className="mb-4 flex items-center gap-3 text-3xl font-black">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-yellow-600">
              <Coffee />
            </span>
            CoffeeShop
          </div>
          <p className="max-w-sm leading-7 text-white/70">
            Café premium para estudiantes, familias y amantes del buen sabor. Sitio desarrollado con React, Vite y Tailwind CSS.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://www.instagram.com" className="rounded-full bg-white/10 p-3 transition hover:bg-white/20" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="https://www.facebook.com" className="rounded-full bg-white/10 p-3 transition hover:bg-white/20" aria-label="Facebook">
              <Facebook size={20} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">Navegación</h3>
          <ul className="space-y-3 text-white/70">
            <li><Link className="transition hover:text-yellow-300" to="/">Inicio</Link></li>
            <li><Link className="transition hover:text-yellow-300" to="/menu">Menú</Link></li>
            <li><Link className="transition hover:text-yellow-300" to="/about">Nosotros</Link></li>
            <li><Link className="transition hover:text-yellow-300" to="/contact">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xl font-bold">Contacto</h3>
          <ul className="space-y-4 text-white/70">
            <li className="flex items-center gap-3"><Mail size={19} /> coffeeshop@email.com</li>
            <li className="flex items-center gap-3"><Phone size={19} /> +591 77777777</li>
            <li className="flex items-center gap-3"><MapPin size={19} /> Cochabamba, Bolivia</li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/50">
        © {new Date().getFullYear()} CoffeeShop. Proyecto académico React.
      </div>
    </footer>
  )
}

export default Footer
