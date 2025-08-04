'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Farmacia() {
  const [currentFilter, setCurrentFilter] = useState('todos');

  const products = [
    {
      id: 1,
      name: 'Multivitamínico Canino',
      price: 49.99,
      originalPrice: 64.99,
      image: 'https://readdy.ai/api/search-image?query=Dog%20multivitamin%20supplement%20bottle%2C%20premium%20pet%20health%20product%2C%20veterinary%20vitamins%2C%20professional%20pharmaceutical%20packaging%2C%20clean%20background%2C%20canine%20nutrition%20supplement&width=300&height=300&seq=dog-multivitamin&orientation=squarish',
      category: 'vitaminas',
      brand: 'Nutri-Vet',
      rating: 4.6,
      reviews: 187
    },
    {
      id: 2,
      name: 'Champú Medicinal Antipulgas',
      price: 34.99,
      originalPrice: 44.99,
      image: 'https://readdy.ai/api/search-image?query=Medicated%20anti-flea%20dog%20shampoo%20bottle%2C%20professional%20pet%20grooming%20product%2C%20veterinary%20flea%20treatment%2C%20clean%20pharmaceutical%20packaging%2C%20pet%20hygiene%20product&width=300&height=300&seq=flea-shampoo&orientation=squarish',
      category: 'higiene',
      brand: 'Advantage',
      rating: 4.7,
      reviews: 234
    },
    {
      id: 3,
      name: 'Antiinflamatorio Felino',
      price: 59.99,
      originalPrice: 79.99,
      image: 'https://readdy.ai/api/search-image?query=Cat%20anti-inflammatory%20medication%20bottle%2C%20veterinary%20prescription%20medicine%2C%20professional%20pharmaceutical%20packaging%2C%20feline%20health%20product%2C%20clean%20background%2C%20cat%20medicine&width=300&height=300&seq=cat-anti-inflammatory&orientation=squarish',
      category: 'medicamentos',
      brand: 'Rimadyl',
      rating: 4.8,
      reviews: 145
    },
    {
      id: 4,
      name: 'Probióticos Digestivos',
      price: 39.99,
      originalPrice: 49.99,
      image: 'https://readdy.ai/api/search-image?query=Pet%20digestive%20probiotics%20supplement%20bottle%2C%20professional%20pet%20health%20product%2C%20veterinary%20digestive%20support%2C%20clean%20pharmaceutical%20packaging%2C%20pet%20stomach%20health%20supplement&width=300&height=300&seq=probiotics&orientation=squarish',
      category: 'digestivos',
      brand: 'Purina Pro Plan',
      rating: 4.5,
      reviews: 167
    },
    {
      id: 5,
      name: 'Colirio Oftálmico',
      price: 24.99,
      originalPrice: 32.99,
      image: 'https://readdy.ai/api/search-image?query=Pet%20eye%20drops%20ophthalmic%20solution%2C%20veterinary%20eye%20care%20product%2C%20professional%20pharmaceutical%20packaging%2C%20clean%20background%2C%20pet%20eye%20medicine%20treatment&width=300&height=300&seq=eye-drops&orientation=squarish',
      category: 'oftalmicos',
      brand: 'Terramycin',
      rating: 4.6,
      reviews: 98
    },
    {
      id: 6,
      name: 'Desparasitante Interno',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://readdy.ai/api/search-image?query=Pet%20deworming%20medication%2C%20internal%20parasite%20treatment%2C%20professional%20veterinary%20pharmaceutical%20packaging%2C%20clean%20background%2C%20pet%20health%20dewormer%20product&width=300&height=300&seq=dewormer&orientation=squarish',
      category: 'desparasitantes',
      brand: 'Drontal',
      rating: 4.7,
      reviews: 203
    }
  ];

  const filteredProducts = currentFilter === 'todos' 
    ? products 
    : products.filter(product => product.category === currentFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50">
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
              <Link href="/jugueteria" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Juguetería</Link>
              <Link href="/accesorios" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Accesorios</Link>
              <Link href="/farmacia" className="text-orange-600 font-semibold whitespace-nowrap cursor-pointer">Farmacia</Link>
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
      <section className="py-16 bg-gradient-to-r from-red-600 to-pink-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Farmacia
          </h1>
          <p className="text-xl text-red-100 mb-8">
            Salud y bienestar integral para tu mascota
          </p>
        </div>
      </section>

      {/* Warning Notice */}
      <section className="py-8 bg-orange-50 border-l-4 border-orange-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4">
              <i className="ri-alert-line text-xl text-orange-600"></i>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-orange-800">Importante</h3>
              <p className="text-orange-700">Consulta siempre con tu veterinario antes de administrar cualquier medicamento a tu mascota.</p>
            </div>
          </div>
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
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setCurrentFilter('vitaminas')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'vitaminas' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Vitaminas
            </button>
            <button
              onClick={() => setCurrentFilter('medicamentos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'medicamentos' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Medicamentos
            </button>
            <button
              onClick={() => setCurrentFilter('higiene')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'higiene' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Higiene
            </button>
            <button
              onClick={() => setCurrentFilter('digestivos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'digestivos' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Digestivos
            </button>
            <button
              onClick={() => setCurrentFilter('desparasitantes')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'desparasitantes' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Desparasitantes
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
                    <span className="text-sm font-medium text-red-600 bg-red-50 px-3 py-1 rounded-full">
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
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
                    Consultar Disponibilidad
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