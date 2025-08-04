'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function OtrosAnimales() {
  const [currentFilter, setCurrentFilter] = useState('todos');

  const products = [
    {
      id: 1,
      name: 'Zupreem Pellets Loros',
      price: 64.99,
      originalPrice: 79.99,
      image: 'https://readdy.ai/api/search-image?query=Zupreem%20colorful%20pellets%20for%20parrots%20and%20large%20birds%2C%20premium%20bird%20nutrition%2C%20vibrant%20multi-colored%20pellets%2C%20professional%20packaging%2C%20clean%20background%2C%20nutritious%20bird%20food&width=300&height=300&seq=zupreem-parrot&orientation=squarish',
      category: 'aves',
      brand: 'Zupreem',
      rating: 4.7,
      reviews: 134
    },
    {
      id: 2,
      name: 'Oxbow Hay Conejo',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://readdy.ai/api/search-image?query=Oxbow%20timothy%20hay%20for%20rabbits%2C%20premium%20quality%20hay%20for%20small%20animals%2C%20natural%20fiber%20nutrition%2C%20professional%20packaging%2C%20clean%20background%2C%20healthy%20rabbit%20food&width=300&height=300&seq=oxbow-hay&orientation=squarish',
      category: 'conejos',
      brand: 'Oxbow',
      rating: 4.8,
      reviews: 198
    },
    {
      id: 3,
      name: 'Tetra Goldfish Flakes',
      price: 19.99,
      originalPrice: 24.99,
      image: 'https://readdy.ai/api/search-image?query=Tetra%20goldfish%20flakes%20aquarium%20fish%20food%2C%20premium%20tropical%20fish%20nutrition%2C%20colorful%20fish%20flakes%2C%20professional%20packaging%2C%20clean%20background%2C%20complete%20fish%20diet&width=300&height=300&seq=tetra-goldfish&orientation=squarish',
      category: 'peces',
      brand: 'Tetra',
      rating: 4.6,
      reviews: 267
    },
    {
      id: 4,
      name: 'Kaytee Hamster Mix',
      price: 24.99,
      originalPrice: 32.99,
      image: 'https://readdy.ai/api/search-image?query=Kaytee%20hamster%20and%20small%20animal%20food%20mix%2C%20premium%20nutrition%20for%20hamsters%2C%20colorful%20seed%20and%20pellet%20mix%2C%20professional%20packaging%2C%20clean%20background%2C%20nutritious%20small%20pet%20food&width=300&height=300&seq=kaytee-hamster&orientation=squarish',
      category: 'roedores',
      brand: 'Kaytee',
      rating: 4.5,
      reviews: 145
    },
    {
      id: 5,
      name: 'Repti Calcium Iguana',
      price: 39.99,
      originalPrice: 49.99,
      image: 'https://readdy.ai/api/search-image?query=Reptile%20calcium%20supplement%20for%20iguanas%20and%20lizards%2C%20premium%20reptile%20nutrition%2C%20specialized%20calcium%20powder%2C%20professional%20packaging%2C%20clean%20background%2C%20reptile%20health%20supplement&width=300&height=300&seq=repti-calcium&orientation=squarish',
      category: 'reptiles',
      brand: 'Zoo Med',
      rating: 4.7,
      reviews: 89
    },
    {
      id: 6,
      name: 'Vitakraft Chinchilla Pellets',
      price: 34.99,
      originalPrice: 44.99,
      image: 'https://readdy.ai/api/search-image?query=Vitakraft%20chinchilla%20pellets%2C%20premium%20nutrition%20for%20chinchillas%2C%20high%20quality%20small%20animal%20food%2C%20professional%20packaging%2C%20clean%20background%2C%20specialized%20chinchilla%20diet&width=300&height=300&seq=vitakraft-chinchilla&orientation=squarish',
      category: 'roedores',
      brand: 'Vitakraft',
      rating: 4.6,
      reviews: 112
    }
  ];

  const filteredProducts = currentFilter === 'todos' 
    ? products 
    : products.filter(product => product.category === currentFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-50">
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
              <Link href="/otros-animales" className="text-orange-600 font-semibold whitespace-nowrap cursor-pointer">Otros Animales</Link>
              <Link href="/jugueteria" className="text-gray-700 hover:text-orange-600 transition-colors whitespace-nowrap cursor-pointer">Juguetería</Link>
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
      <section className="py-16 bg-gradient-to-r from-green-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Otros Animales
          </h1>
          <p className="text-xl text-green-100 mb-8">
            Cuidado especializado para mascotas únicas y exóticas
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
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setCurrentFilter('aves')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'aves' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Aves
            </button>
            <button
              onClick={() => setCurrentFilter('conejos')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'conejos' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Conejos
            </button>
            <button
              onClick={() => setCurrentFilter('peces')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'peces' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Peces
            </button>
            <button
              onClick={() => setCurrentFilter('roedores')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'roedores' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Roedores
            </button>
            <button
              onClick={() => setCurrentFilter('reptiles')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                currentFilter === 'reptiles' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Reptiles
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
                    <span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full">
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
                  <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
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