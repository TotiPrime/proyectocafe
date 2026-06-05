import AboutPreview from '../components/AboutPreview'
import Hero from '../components/Hero'
import Products from '../components/Products'

function Home() {
  return (
    <>
      <Hero />
      <Products limit={4} title="Menú destacado" subtitle="Los favoritos de nuestros clientes para comenzar el día con energía." />
      <AboutPreview />
    </>
  )
}

export default Home
