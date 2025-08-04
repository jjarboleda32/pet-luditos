'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Devoluciones() {
  const [activeTab, setActiveTab] = useState('policy');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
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
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Devoluciones y Reembolsos
          </h1>
          <p className="text-xl text-orange-100 mb-8">
            Tu satisfacción es nuestra prioridad. Política de devolución simple y transparente
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-1 bg-gray-100 p-1 rounded-full">
            <button
              onClick={() => handleTabChange('policy')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'policy'
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              Política de Devolución
            </button>
            <button
              onClick={() => handleTabChange('process')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'process'
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              Proceso de Devolución
            </button>
            <button
              onClick={() => handleTabChange('form')}
              className={`px-6 py-3 rounded-full font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-600 hover:text-orange-600'
              }`}
            >
              Solicitar Devolución
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'policy' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Política de Devolución</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Condiciones Generales</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 text-xl mr-3 mt-1"></i>
                      <span>Devoluciones aceptadas dentro de los 30 días posteriores a la compra</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 text-xl mr-3 mt-1"></i>
                      <span>Productos en perfecto estado y con empaque original</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 text-xl mr-3 mt-1"></i>
                      <span>Factura o comprobante de compra requerido</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-check-line text-green-500 text-xl mr-3 mt-1"></i>
                      <span>Reembolso completo sin preguntas</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Productos No Retornables</h3>
                  <ul className="space-y-3 text-gray-600">
                    <li className="flex items-start">
                      <i className="ri-close-line text-red-500 text-xl mr-3 mt-1"></i>
                      <span>Alimentos abiertos o con fecha de caducidad próxima</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-close-line text-red-500 text-xl mr-3 mt-1"></i>
                      <span>Medicamentos y productos farmacéuticos</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-close-line text-red-500 text-xl mr-3 mt-1"></i>
                      <span>Productos personalizados o hechos a medida</span>
                    </li>
                    <li className="flex items-start">
                      <i className="ri-close-line text-red-500 text-xl mr-3 mt-1"></i>
                      <span>Productos de higiene usados</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Métodos de Reembolso</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Reembolso Original</h4>
                      <p className="text-gray-600">Devolvemos el dinero al método de pago original (5-7 días hábiles)</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-2">Crédito en Tienda</h4>
                      <p className="text-gray-600">Crédito inmediato para futuras compras con 10% adicional</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Proceso de Devolución</h2>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Contacta con Nosotros</h3>
                    <p className="text-gray-600">Llama al (555) 123-4567 o envía un email a devoluciones@pet-luditos.com con tu número de pedido.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Recibe la Autorización</h3>
                    <p className="text-gray-600">Te enviaremos un código de autorización de devolución (RMA) y las instrucciones de envío.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Empaca el Producto</h3>
                    <p className="text-gray-600">Empaca el producto en su caja original con todos los accesorios y la factura.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                    4
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Envía el Producto</h3>
                    <p className="text-gray-600">Envía el producto usando la etiqueta prepagada que te proporcionamos.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-6">
                    5
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Recibe tu Reembolso</h3>
                    <p className="text-gray-600">Procesamos tu reembolso dentro de 2-3 días hábiles después de recibir el producto.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Tiempo de Procesamiento</h3>
                <p className="text-blue-800">El proceso completo toma entre 7-10 días hábiles desde que inicias la devolución hasta que recibes tu reembolso.</p>
              </div>
            </div>
          )}

          {activeTab === 'form' && (
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Solicitar Devolución</h2>
              
              <form id="returnForm" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="orderNumber" className="block text-sm font-medium text-gray-700 mb-2">
                      Número de Pedido
                    </label>
                    <input
                      type="text"
                      id="orderNumber"
                      name="orderNumber"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                      placeholder="Ej: PL-2024-001234"
                    />
                  </div>

                  <div>
                    <label htmlFor="purchaseDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Fecha de Compra
                    </label>
                    <input
                      type="date"
                      id="purchaseDate"
                      name="purchaseDate"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="customerEmail" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors"
                    placeholder="tu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="returnReason" className="block text-sm font-medium text-gray-700 mb-2">
                    Motivo de la Devolución
                  </label>
                  <div className="relative">
                    <select
                      id="returnReason"
                      name="returnReason"
                      required
                      className="w-full px-4 py-3 pr-8 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors appearance-none bg-white"
                    >
                      <option value="">Selecciona un motivo</option>
                      <option value="defective">Producto defectuoso</option>
                      <option value="wrong-item">Producto incorrecto</option>
                      <option value="not-as-described">No coincide con la descripción</option>
                      <option value="damaged">Producto dañado</option>
                      <option value="changed-mind">Cambié de opinión</option>
                      <option value="other">Otro</option>
                    </select>
                    <i className="ri-arrow-down-s-line absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                  </div>
                </div>

                <div>
                  <label htmlFor="returnDescription" className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción Detallada
                  </label>
                  <textarea
                    id="returnDescription"
                    name="returnDescription"
                    required
                    rows={4}
                    maxLength={500}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors resize-none"
                    placeholder="Describe el problema o motivo de la devolución (máximo 500 caracteres)"
                  />
                </div>

                <div>
                  <label htmlFor="refundMethod" className="block text-sm font-medium text-gray-700 mb-2">
                    Método de Reembolso Preferido
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="refundMethod"
                        value="original"
                        className="mr-3 text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-gray-700">Método de pago original</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="refundMethod"
                        value="store-credit"
                        className="mr-3 text-orange-600 focus:ring-orange-500"
                      />
                      <span className="text-gray-700">Crédito en tienda (+10% adicional)</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Solicitar Devolución
                </button>
              </form>
            </div>
          )}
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