import { BrowserRouter, Route, Routes } from 'react-router-dom'
import CartSidebar from './components/CartSidebar'
import MainLayout from './layouts/MainLayout'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Menu from './pages/Menu'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <CartSidebar />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
