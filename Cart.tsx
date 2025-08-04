
'use client';

import { useState, useEffect } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const savedCart = localStorage.getItem('petluditos-cart');
    if (savedCart) {
      const items = JSON.parse(savedCart);
      setCartItems(items);
      calculateTotal(items);
    }
  }, [isOpen]);

  const calculateTotal = (items: CartItem[]) => {
    const newTotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotal(newTotal);
  };

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }

    const updatedItems = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedItems);
    calculateTotal(updatedItems);
    localStorage.setItem('petluditos-cart', JSON.stringify(updatedItems));
  };

  const removeItem = (id: number) => {
    const updatedItems = cartItems.filter(item => item.id !== id);
    setCartItems(updatedItems);
    calculateTotal(updatedItems);
    localStorage.setItem('petluditos-cart', JSON.stringify(updatedItems));
  };

  const checkout = () => {
    const orderData = {
      items: cartItems,
      total: total,
      timestamp: new Date().toISOString(),
      orderId: Date.now().toString()
    };

    // Guardar pedido en localStorage para administración
    const existingOrders = JSON.parse(localStorage.getItem('petluditos-orders') || '[]');
    existingOrders.push(orderData);
    localStorage.setItem('petluditos-orders', JSON.stringify(existingOrders));

    // Limpiar carrito
    setCartItems([]);
    localStorage.removeItem('petluditos-cart');
    setTotal(0);
    
    alert('¡Pedido realizado con éxito! Te contactaremos pronto.');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Tu Carrito</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer">
            <i className="ri-close-line text-xl text-gray-600"></i>
          </button>
        </div>

        <div className="overflow-y-auto max-h-96 p-6">
          {cartItems.length === 0 ? (
            <div className="text-center py-8">
              <i className="ri-shopping-cart-line text-4xl text-gray-400 mb-4"></i>
              <p className="text-gray-600">Tu carrito está vacío</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-sm">{item.name}</h3>
                    <p className="text-green-600 font-bold">${item.price}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 cursor-pointer"
                    >
                      <i className="ri-subtract-line text-orange-600"></i>
                    </button>
                    <span className="font-semibold px-2">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center hover:bg-orange-200 cursor-pointer"
                    >
                      <i className="ri-add-line text-orange-600"></i>
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="w-8 h-8 text-red-500 hover:bg-red-50 rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <i className="ri-delete-bin-line"></i>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span className="text-green-600">${total.toFixed(2)}</span>
            </div>
            <button 
              onClick={checkout}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
            >
              Realizar Pedido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
