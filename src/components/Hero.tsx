import { ArrowRight, Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-coffee-900 pt-20 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-coffee-900 via-coffee-900/75 to-coffee-900/20" />

      <div className="container-page relative flex min-h-[calc(100vh-5rem)] items-center py-20">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-yellow-100 backdrop-blur">
            <Coffee size={18} />
            Café premium · Postres artesanales · Atención rápida
          </div>

          <h1 className="mb-6 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Disfruta el mejor café en un solo lugar
          </h1>

          <p className="mb-9 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            Una cafetería moderna con menú interactivo, productos destacados y carrito de compras profesional.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/menu" className="btn-primary gap-2">
              Ver Menú <ArrowRight size={20} />
            </Link>
            <Link to="/about" className="btn-secondary">
              Conocer la cafetería
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
