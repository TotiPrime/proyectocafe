import { Mail, MapPin, Phone } from 'lucide-react'
import { FormEvent, useState } from 'react'

function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="pt-20">
      <section className="bg-coffee-800 py-20 text-white">
        <div className="container-page text-center">
          <h1 className="text-5xl font-black sm:text-6xl">Contacto</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Envíanos tus consultas, pedidos especiales o reservas para eventos.
          </p>
        </div>
      </section>

      <section className="bg-coffee-50 py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-5">
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <Mail className="mb-4 text-yellow-700" />
              <h3 className="font-black text-coffee-800">Email</h3>
              <p className="mt-1 text-gray-600">coffeeshop@email.com</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <Phone className="mb-4 text-yellow-700" />
              <h3 className="font-black text-coffee-800">Teléfono</h3>
              <p className="mt-1 text-gray-600">+591 79729710</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-soft">
              <MapPin className="mb-4 text-yellow-700" />
              <h3 className="font-black text-coffee-800">Dirección</h3>
              <p className="mt-1 text-gray-600">Cochabamba, Bolivia</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-[2rem] bg-white p-8 shadow-soft">
            {sent && (
              <div className="mb-6 rounded-2xl bg-green-50 p-4 font-semibold text-green-700">
                Mensaje enviado correctamente. Nos pondremos en contacto contigo.
              </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-bold text-coffee-800">Nombre</span>
                <input
                  required
                  type="text"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-4 outline-none transition focus:border-coffee-800 focus:ring-4 focus:ring-coffee-800/10"
                  placeholder="Tu nombre"
                />
              </label>

              <label className="block">
                <span className="mb-2 block font-bold text-coffee-800">Email</span>
                <input
                  required
                  type="email"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-4 outline-none transition focus:border-coffee-800 focus:ring-4 focus:ring-coffee-800/10"
                  placeholder="correo@email.com"
                />
              </label>
            </div>

            <label className="mt-6 block">
              <span className="mb-2 block font-bold text-coffee-800">Mensaje</span>
              <textarea
                required
                rows={6}
                className="w-full resize-none rounded-2xl border border-gray-200 px-4 py-4 outline-none transition focus:border-coffee-800 focus:ring-4 focus:ring-coffee-800/10"
                placeholder="Escribe tu mensaje..."
              />
            </label>

            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              Enviar mensaje
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Contact
