'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function PreguntasFrecuentes() {
  const [activeQuestion, setActiveQuestion] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const faqs = [
    {
      category: 'Pedidos y Compras',
      questions: [
        {
          question: '¿Cómo puedo hacer un pedido?',
          answer: 'Puedes hacer tu pedido directamente en nuestro sitio web navegando por las categorías, agregando productos al carrito y completando el proceso de compra. También puedes llamarnos al (555) 123-4567 para hacer tu pedido por teléfono.'
        },
        {
          question: '¿Qué métodos de pago aceptan?',
          answer: 'Aceptamos tarjetas de crédito (Visa, MasterCard, American Express), tarjetas de débito, PayPal y transferencias bancarias. Todos los pagos son procesados de forma segura.'
        },
        {
          question: '¿Puedo cancelar mi pedido?',
          answer: 'Sí, puedes cancelar tu pedido sin costo adicional si aún no ha sido procesado. Contáctanos inmediatamente después de realizar tu pedido para solicitar la cancelación.'
        },
        {
          question: '¿Ofrecen descuentos para compras frecuentes?',
          answer: 'Sí, tenemos un programa de fidelidad donde acumulas puntos con cada compra. También ofrecemos descuentos especiales para suscriptores y compras recurrentes de alimento.'
        }
      ]
    },
    {
      category: 'Envíos y Entregas',
      questions: [
        {
          question: '¿Cuánto tiempo tarda la entrega?',
          answer: 'Las entregas en la ciudad principal toman 24-48 horas. Para otras ciudades principales: 2-3 días. Para el interior del país: 3-5 días hábiles.'
        },
        {
          question: '¿Cuánto cuesta el envío?',
          answer: 'El envío es gratuito en compras superiores a $150. Para compras menores, el envío estándar cuesta $15 y el envío express $25.'
        },
        {
          question: '¿Puedo rastrear mi pedido?',
          answer: 'Sí, una vez que tu pedido sea despachado, recibirás un código de seguimiento por email para monitorear tu envío en tiempo real.'
        },
        {
          question: '¿Entregan en fines de semana?',
          answer: 'Entregamos de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM. No realizamos entregas los domingos.'
        }
      ]
    },
    {
      category: 'Productos y Calidad',
      questions: [
        {
          question: '¿Cómo sé qué alimento es mejor para mi mascota?',
          answer: 'Recomendamos consultar con tu veterinario para determinar las necesidades específicas de tu mascota. También puedes contactar a nuestro equipo de especialistas para recibir asesoramiento personalizado.'
        },
        {
          question: '¿Los productos tienen garantía?',
          answer: 'Sí, todos nuestros productos cuentan con garantía de satisfacción del 100%. Si no estás satisfecho con tu compra, puedes devolverla dentro de los 30 días.'
        },
        {
          question: '¿Verifican la fecha de caducidad de los alimentos?',
          answer: 'Absolutamente. Verificamos todas las fechas de caducidad y solo vendemos productos frescos con al menos 6 meses de vida útil restante.'
        },
        {
          question: '¿Tienen productos orgánicos o naturales?',
          answer: 'Sí, ofrecemos una amplia gama de productos orgánicos, naturales y sin granos. Puedes filtrar por estas opciones en cada categoría de productos.'
        }
      ]
    },
    {
      category: 'Farmacia y Medicamentos',
      questions: [
        {
          question: '¿Necesito receta para medicamentos veterinarios?',
          answer: 'Sí, algunos medicamentos requieren receta veterinaria. Puedes subir la receta durante el proceso de compra o enviarla por email a farmacia@pet-luditos.com.'
        },
        {
          question: '¿Cómo almacenan los medicamentos?',
          answer: 'Todos los medicamentos se almacenan en condiciones controladas de temperatura y humedad según las especificaciones del fabricante para garantizar su efectividad.'
        },
        {
          question: '¿Puedo consultar con un veterinario online?',
          answer: 'Actualmente no ofrecemos consultas veterinarias online, pero podemos referirte a veterinarios de confianza en tu área.'
        }
      ]
    },
    {
      category: 'Cuenta y Servicio al Cliente',
      questions: [
        {
          question: '¿Necesito crear una cuenta para comprar?',
          answer: 'No es obligatorio, pero crear una cuenta te permite rastrear pedidos, guardar direcciones, acceder a descuentos exclusivos y ver tu historial de compras.'
        },
        {
          question: '¿Cómo puedo contactar al servicio al cliente?',
          answer: 'Puedes contactarnos por teléfono al (555) 123-4567, email a info@pet-luditos.com, o a través del formulario de contacto en nuestro sitio web.'
        },
        {
          question: '¿Tienen horarios de atención?',
          answer: 'Nuestro servicio al cliente está disponible de lunes a viernes de 9:00 AM a 6:00 PM, y sábados de 9:00 AM a 2:00 PM. Los emails se responden dentro de 24 horas.'
        },
        {
          question: '¿Puedo cambiar mi información de contacto?',
          answer: 'Sí, puedes actualizar tu información de contacto, direcciones y preferencias ingresando a tu cuenta o contactándonos directamente.'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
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
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Preguntas Frecuentes
          </h1>
          <p className="text-xl text-purple-100 mb-8">
            Encuentra respuestas rápidas a las dudas más comunes sobre nuestros productos y servicios
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {faqs.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h2>
                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const globalIndex = categoryIndex * 100 + questionIndex;
                    const isOpen = activeQuestion === globalIndex;
                    
                    return (
                      <div key={questionIndex} className="bg-white rounded-lg shadow-md overflow-hidden">
                        <button
                          onClick={() => toggleQuestion(globalIndex)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                          <h3 className="text-lg font-semibold text-gray-900 pr-4">
                            {faq.question}
                          </h3>
                          <i className={`ri-arrow-down-s-line text-2xl text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
                        </button>
                        
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-600 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">¿No encontraste lo que buscabas?</h2>
          <p className="text-xl text-orange-100 mb-8">
            Nuestro equipo de servicio al cliente está listo para ayudarte
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacto" className="bg-white text-orange-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
              Contáctanos
            </Link>
            <button className="bg-orange-700 hover:bg-orange-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors whitespace-nowrap cursor-pointer">
              Llamar: (555) 123-4567
            </button>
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