'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Jugueteria() {
  const [currentFilter, setCurrentFilter] = useState('todos');

  const products = [
    {
      id: 1,
      name: 'Kong Classic Rojo',
      price: 24.99,
      originalPrice: 32.99,
      image: 'https://readdy.ai/api/search-image?query=Kong%20Classic%20red%20rubber%20dog%20toy%2C%20durable%20interactive%20pet%20toy%2C%20bright%20red%20color%2C%20professional%20product%20photography%2C%20clean%20white%20background%2C%20indestructible%20dog%20chew%20toy&width=300&height=300&seq=kong-classic&orientation=squarish',
      category: 'perros',
      brand: 'Kong',
      rating: 4.9,
      reviews: 423
    },
    {
      id: 2,
      name: 'Ratón de Peluche con Catnip',
      price: 12.99,
      originalPrice: 16.99,
      image: 'https://readdy.ai/api/search-image?query=Plush%20mouse%20cat%20toy%20with%20catnip%2C%20soft%20colorful%20fabric%20mouse%2C%20interactive%20cat%20toy%2C%20professional%20product%20photography%2C%20clean%20background%2C%20cute%20cat%20plaything&width=300&height=300&seq=catnip-mouse&orientation=squarish',
      category: 'gatos',
      brand: 'Petstages',
      rating: 4.7,
      reviews: 289
    },
    {
      id: 3,
      name: 'Cuerda de Algodón Triple',
      price: 18.99,
      originalPrice: 24.99,
      image: 'https://readdy.ai/api/search-image?query=Triple%20cotton%20rope%20dog%20toy%2C%20natural%20fiber%20rope%20for%20dogs%2C%20durable%20tug%20toy%2C%20professional%20product%20photography%2C%20clean%20background%2C%20braided%20rope%20pet%20toy&width=300&height=300&seq=cotton-rope&orientation=squarish',
      category: 'perros',
      brand: 'Mammoth',
      rating: 4.6,
      reviews: 198
    },
    {
      id: 4,
      name: 'Pelota Láser Interactiva',
      price: 39.99,
      originalPrice: 49.99,
      image: 'https://readdy.ai/api/search-image?query=Interactive%20laser%20ball%20cat%20toy%2C%20electronic%20pet%20toy%20with%20laser%20pointer%2C%20modern%20cat%20entertainment%20device%2C%20professional%20product%20photography%2C%20clean%20background%2C%20high-tech%20cat%20toy&width=300&height=300&seq=laser-ball&orientation=squarish',
      category: 'gatos',
      brand: 'PetSafe',
      rating: 4.8,
      reviews: 145
    },
    {
      id: 5,
      name: 'Frisbee Flotante',
      price: 22.99,
      originalPrice: 29.99,
      image: 'https://readdy.ai/api/search-image?query=Floating%20frisbee%20dog%20toy%2C%20bright%20colored%20flying%20disc%20for%20dogs%2C%20water-safe%20pet%20toy%2C%20professional%20product%20photography%2C%20clean%20background%2C%20outdoor%20dog%20plaything&width=300&height=300&seq=floating-frisbee&orientation=squarish',
      category: 'perros',
      brand: 'Chuckit!',
      rating: 4.7,
      reviews: 234
    },
    {
      id: 6,
      name: 'Túnel Plegable para Gatos',
      price: 34.99,
      originalPrice: 44.99,
      image: 'https://readdy.ai/api/search-image?query=Collapsible%20cat%20tunnel%20toy%2C%20colorful%20fabric%20tunnel%20for%20cats%2C%20interactive%20cat%20hideaway%2C%20professional%20product%20photography%2C%20clean%20background%2C%20foldable%20cat%20play%20tunnel&width=300&height=300&seq=cat-tunnel&orientation=squarish',
      category: 'gatos',
      brand: 'Pawaboo',
      rating: 4.5,
      reviews: 167
    }
  ];

  const filteredProducts = currentFilter === 'todos' 
    ? products 
    : products.filter(product => product.category === currentFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-orange-600 font-serif">
                Pet-luditos.com
              </Link>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link href="/alimento-perro" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Alimento para Perro</Link>
              <Link href="/alimento-gato" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Alimento para Gato</Link>
              <Link href="/otros-animales" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Otros Animales</Link>
              <Link href="/jugueteria" className="text-orange-600 font-semibold whitespace-nowrap cursor-pointer">Juguetería</Link>
              <Link href="/accesorios" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Accesorios</Link>
              <Link href="/farmacia" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Farmacia</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">
                <i className="ri-search-line text-xl"></i>
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-orange-600 transition-colors cursor-pointer">
                <i className="ri-shopping-cart-line text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-yellow-600 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Juguetería
          </h1>
          <p className="text-xl text-yellow-100 mb-8">
            Diversión garantizada para mantener a tu mascota feliz y activa
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setCurrentFilter('todos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'todos' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setCurrentFilter('perros')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'perros' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Perros
            </button>
            <button
              onClick={() => setCurrentFilter('gatos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'gatos' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Gatos
            </button>
            <button
              onClick={() => setCurrentFilter('interactivos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'interactivos' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Interactivos
            </button>
            <button
              onClick={() => setCurrentFilter('peluche')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'peluche' 
                  ? 'bg-yellow-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Peluche
            </button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-top"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                      {product.brand}
                    </span>
                    <div className="flex items-center space-x-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="text-sm text-gray-600">{product.rating}</span>
                      <span className="text-sm text-gray-400">({product.reviews})</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold text-green-600">${product.price}</span>
                    <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                  </div>
                  <button className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-pink-100 to-purple-100 text-gray-700 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 font-serif text-gray-800">Pet-luditos.com</h3>
              <p className="text-gray-600">El mejor lugar para consentir a tu mascota con productos de calidad y amor.</p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-800">Categorías</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link href="/alimento-perro" className="hover:text-orange-500 transition-colors cursor-pointer">Alimento para Perro</Link></li>
                <li><Link href="/alimento-gato" className="hover:text-orange-500 transition-colors cursor-pointer">Alimento para Gato</Link></li>
                <li><Link href="/otros-animales" className="hover:text-orange-500 transition-colors cursor-pointer">Otros Animales</Link></li>
                <li><Link href="/jugueteria" className="hover:text-orange-500 transition-colors cursor-pointer">Juguetería</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-800">Ayuda</h4>
              <ul className="space-y-2 text-gray-600">
                <li><Link href="/contacto" className="hover:text-orange-500 transition-colors cursor-pointer">Contacto</Link></li>
                <li><Link href="/envios" className="hover:text-orange-500 transition-colors cursor-pointer">Envíos</Link></li>
                <li><Link href="/devoluciones" className="hover:text-orange-500 transition-colors cursor-pointer">Devoluciones</Link></li>
                <li><Link href="/preguntas-frecuentes" className="hover:text-orange-500 transition-colors cursor-pointer">FAQ</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4 text-gray-800">Síguenos</h4>
              <div className="flex space-x-4">
                <button className="w-10 h-10 bg-pink-400 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors cursor-pointer">
                  <i className="ri-facebook-fill text-xl text-white"></i>
                </button>
                <button className="w-10 h-10 bg-purple-400 rounded-full flex items-center justify-center hover:bg-purple-500 transition-colors cursor-pointer">
                  <i className="ri-instagram-fill text-xl text-white"></i>
                </button>
                <button className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors cursor-pointer">
                  <i className="ri-twitter-fill text-xl text-white"></i>
                </button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-pink-200 mt-8 pt-8 text-center text-gray-500">
            <p>&copy; 2024 Pet-luditos.com. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}