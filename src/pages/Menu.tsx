import Products from '../components/Products'

function Menu() {
  return (
    <div className="pt-20">
      <section className="bg-coffee-800 py-20 text-center text-white">
        <div className="container-page">
          <h1 className="text-5xl font-black sm:text-6xl">Menú completo</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/75">
            Explora bebidas calientes, bebidas frías y postres. Agrega productos al carrito y revisa el total automáticamente.
          </p>
        </div>
      </section>
      <Products title="Todos los productos" subtitle="Selecciona tus favoritos y arma tu pedido desde el carrito lateral." />
    </div>
  )
}

export default Menu
