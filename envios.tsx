'use client';

import Link from 'next/link';

export default function Envios() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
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
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Información de Envíos
          </h1>
          <p className="text-xl text-green-100 mb-8">
            Entregamos el amor a tu mascota directamente en tu puerta
          </p>
        </div>
      </section>

      {/* Shipping Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-truck-fill text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Envío Rápido</h3>
              <p className="text-gray-600">Entrega en 24-48 horas en la ciudad</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-fill text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Envío Seguro</h3>
              <p className="text-gray-600">Empaque especial para productos frágiles</p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-gift-fill text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras superiores a $150</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Information */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Detalles del Envío</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Shipping Times */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Tiempos de Entrega</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Ciudad Principal</h4>
                    <p className="text-sm text-gray-600">Área metropolitana</p>
                  </div>
                  <span className="text-green-600 font-semibold">24-48 horas</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Ciudades Principales</h4>
                    <p className="text-sm text-gray-600">Otras ciudades importantes</p>
                  </div>
                  <span className="text-blue-600 font-semibold">2-3 días</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Interior del País</h4>
                    <p className="text-sm text-gray-600">Zonas rurales y remotas</p>
                  </div>
                  <span className="text-purple-600 font-semibold">3-5 días</span>
                </div>
              </div>
            </div>

            {/* Shipping Costs */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Costos de Envío</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Compras + $150</h4>
                    <p className="text-sm text-gray-600">Envío completamente gratis</p>
                  </div>
                  <span className="text-green-600 font-semibold">Gratis</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Envío Estándar</h4>
                    <p className="text-sm text-gray-600">Compras menores a $150</p>
                  </div>
                  <span className="text-blue-600 font-semibold">$15</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-gray-900">Envío Express</h4>
                    <p className="text-sm text-gray-600">Entrega en 24 horas</p>
                  </div>
                  <span className="text-purple-600 font-semibold">$25</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Process */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Proceso de Envío</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Procesamos tu Pedido</h3>
              <p className="text-gray-600">Verificamos disponibilidad y preparamos tu orden</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Empacamos con Cuidado</h3>
              <p className="text-gray-600">Protegemos cada producto para un envío seguro</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Enviamos tu Pedido</h3>
              <p className="text-gray-600">Entregamos a nuestros socios de transporte</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Recibe en tu Puerta</h3>
              <p className="text-gray-600">Tu mascota ya puede disfrutar sus productos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Policy */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Políticas de Envío</h2>
          
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Horarios de Entrega</h3>
                <p className="text-gray-600">Las entregas se realizan de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM.</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Seguimiento del Pedido</h3>
                <p className="text-gray-600">Recibirás un código de seguimiento vía email para monitorear tu pedido en tiempo real.</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Empaque Especial</h3>
                <p className="text-gray-600">Productos frágiles y alimentos perecederos se envían con empaque especial para mantener su calidad.</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Direcciones de Entrega</h3>
                <p className="text-gray-600">Entregamos en domicilios, oficinas y edificios. Asegúrate de proporcionar información completa de contacto.</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Productos Farmacéuticos</h3>
                <p className="text-gray-600">Los medicamentos veterinarios pueden requerir prescripción médica y tienen condiciones especiales de envío.</p>
              </div>
            </div>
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