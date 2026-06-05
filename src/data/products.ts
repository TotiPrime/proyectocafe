export interface Product {
  id: number
  name: string
  category: 'Café' | 'Postre' | 'Especial'
  price: number
  image: string
  description: string
  badge?: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Cappuccino Cremoso',
    category: 'Café',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    description: 'Espresso intenso con leche vaporizada y espuma suave.',
    badge: 'Más pedido',
  },
  {
    id: 2,
    name: 'Latte Vainilla',
    category: 'Café',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1521305916504-4a1121188589?auto=format&fit=crop&w=900&q=80',
    description: 'Mezcla delicada de espresso, leche y esencia de vainilla.',
  },
  {
    id: 3,
    name: 'Mocha Chocolate',
    category: 'Especial',
    price: 6.2,
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80',
    description: 'Café con chocolate premium, leche cremosa y cacao.',
    badge: 'Premium',
  },
  {
    id: 4,
    name: 'Espresso Italiano',
    category: 'Café',
    price: 3.5,
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=80',
    description: 'El clásico espresso con aroma fuerte y cuerpo intenso.',
  },
  {
    id: 5,
    name: 'Cheesecake de Café',
    category: 'Postre',
    price: 4.75,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80',
    description: 'Postre suave con base crocante y toque de café tostado.',
  },
  {
    id: 6,
    name: 'Brownie Artesanal',
    category: 'Postre',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
    description: 'Chocolate intenso, textura húmeda y nueces seleccionadas.',
  },
  {
    id: 7,
    name: 'Cold Brew Caramelo',
    category: 'Especial',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
    description: 'Café frío de extracción lenta con caramelo artesanal.',
  },
  {
    id: 8,
    name: 'Croissant Mantequilla',
    category: 'Postre',
    price: 3.25,
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=900&q=80',
    description: 'Hojaldre dorado, crujiente y recién horneado.',
  },
]
