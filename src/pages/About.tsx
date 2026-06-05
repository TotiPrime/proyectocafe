import { Coffee, HeartHandshake, Sparkles } from 'lucide-react'

function About() {
  return (
    <div className="pt-20">
      <section className="bg-white py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="mb-4 inline-block rounded-full bg-yellow-100 px-4 py-2 text-sm font-bold text-yellow-800">
              Nuestra historia
            </span>
            <h1 className="text-5xl font-black text-coffee-800 sm:text-6xl">Sobre Nosotros</h1>
            <p className="mt-6 text-lg leading-9 text-gray-600">
              Somos una cafetería apasionada por ofrecer café premium de alta calidad, postres artesanales y una experiencia cómoda para nuestros clientes.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2.5rem] shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80"
              alt="Interior de cafetería moderna"
              className="h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-coffee-50 py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Coffee,
              title: 'Café premium',
              text: 'Bebidas preparadas con granos seleccionados y técnicas modernas.',
            },
            {
              icon: Sparkles,
              title: 'Diseño moderno',
              text: 'Interfaz responsive, limpia y pensada como producto real.',
            },
            {
              icon: HeartHandshake,
              title: 'Atención cercana',
              text: 'Contacto directo, información clara y experiencia sencilla.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <article key={item.title} className="rounded-3xl bg-white p-8 shadow-soft">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-coffee-800 text-white">
                  <Icon />
                </div>
                <h3 className="text-2xl font-black text-coffee-800">{item.title}</h3>
                <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default About
