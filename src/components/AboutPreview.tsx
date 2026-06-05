import { Award, Clock, Leaf } from 'lucide-react'
import { Link } from 'react-router-dom'

const items = [
  {
    icon: Leaf,
    title: 'Granos seleccionados',
    text: 'Trabajamos con café de alta calidad y preparación cuidada.',
  },
  {
    icon: Clock,
    title: 'Atención rápida',
    text: 'Menú claro, carrito moderno y proceso de compra sencillo.',
  },
  {
    icon: Award,
    title: 'Experiencia premium',
    text: 'Diseño profesional, responsive y listo para publicar.',
  },
]

function AboutPreview() {
  return (
    <section className="bg-white py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <span className="mb-3 inline-block rounded-full bg-coffee-100 px-4 py-2 text-sm font-bold text-coffee-800">
            Sobre nosotros
          </span>
          <h2 className="text-4xl font-black text-coffee-800 sm:text-5xl">
            Una cafetería pensada para verse como una marca real
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Este proyecto incluye estructura profesional, componentes reutilizables, rutas, productos dinámicos y carrito de compras con estado global.
          </p>
          <Link to="/about" className="btn-primary mt-8">
            Leer más
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="rounded-3xl bg-coffee-50 p-6 shadow-soft">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-yellow-600 text-white">
                  <Icon />
                </div>
                <h3 className="text-xl font-black text-coffee-800">{item.title}</h3>
                <p className="mt-2 leading-7 text-gray-600">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AboutPreview
