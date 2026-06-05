import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-coffee-50 px-5 pt-20 text-center">
      <div>
        <p className="text-7xl font-black text-yellow-700">404</p>
        <h1 className="mt-4 text-4xl font-black text-coffee-800">Página no encontrada</h1>
        <p className="mt-3 text-gray-600">La ruta que intentas visitar no existe.</p>
        <Link to="/" className="btn-primary mt-8">
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}

export default NotFound
