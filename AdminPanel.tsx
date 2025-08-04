
'use client';

import { useState, useEffect } from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  brand: string;
  rating: number;
  reviews: number;
  stock: number;
  description?: string;
}

interface Order {
  orderId: string;
  items: any[];
  total: number;
  timestamp: string;
  status: 'pending' | 'completed' | 'cancelled';
  customerInfo?: {
    name: string;
    email: string;
    phone: string;
  };
}

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    originalPrice: '',
    image: '',
    category: '',
    brand: '',
    stock: '',
    description: ''
  });

  useEffect(() => {
    if (isOpen) {
      loadProducts();
      loadOrders();
    }
  }, [isOpen]);

  const loadProducts = () => {
    const savedProducts = localStorage.getItem('petluditos-products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Productos por defecto
      const defaultProducts: Product[] = [
        {
          id: 1,
          name: 'Royal Canin Adult',
          price: 89.99,
          originalPrice: 109.99,
          image: 'https://readdy.ai/api/search-image?query=Premium%20Royal%20Canin%20dog%20food%20bag%20for%20adult%20dogs&width=300&height=300&seq=royal-canin-admin&orientation=squarish',
          category: 'alimento-perro',
          brand: 'Royal Canin',
          rating: 4.8,
          reviews: 245,
          stock: 50
        }
      ];
      setProducts(defaultProducts);
      localStorage.setItem('petluditos-products', JSON.stringify(defaultProducts));
    }
  };

  const loadOrders = () => {
    const savedOrders = localStorage.getItem('petluditos-orders');
    if (savedOrders) {
      const orders = JSON.parse(savedOrders).map((order: any) => ({
        ...order,
        status: order.status || 'pending'
      }));
      setOrders(orders);
    }
  };

  const saveProduct = () => {
    const productData: Product = {
      id: editingProduct?.id || Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      originalPrice: parseFloat(newProduct.originalPrice),
      image: newProduct.image || 'https://readdy.ai/api/search-image?query=Pet%20product%20placeholder&width=300&height=300&seq=default-product&orientation=squarish',
      category: newProduct.category,
      brand: newProduct.brand,
      rating: editingProduct?.rating || 4.5,
      reviews: editingProduct?.reviews || 0,
      stock: parseInt(newProduct.stock),
      description: newProduct.description
    };

    let updatedProducts;
    if (editingProduct) {
      updatedProducts = products.map(p => p.id === editingProduct.id ? productData : p);
    } else {
      updatedProducts = [...products, productData];
    }

    setProducts(updatedProducts);
    localStorage.setItem('petluditos-products', JSON.stringify(updatedProducts));
    
    setIsAddingProduct(false);
    setEditingProduct(null);
    setNewProduct({
      name: '',
      price: '',
      originalPrice: '',
      image: '',
      category: '',
      brand: '',
      stock: '',
      description: ''
    });
  };

  const editProduct = (product: Product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      price: product.price.toString(),
      originalPrice: product.originalPrice.toString(),
      image: product.image,
      category: product.category,
      brand: product.brand,
      stock: product.stock.toString(),
      description: product.description || ''
    });
    setIsAddingProduct(true);
  };

  const deleteProduct = (id: number) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      const updatedProducts = products.filter(p => p.id !== id);
      setProducts(updatedProducts);
      localStorage.setItem('petluditos-products', JSON.stringify(updatedProducts));
    }
  };

  const updateOrderStatus = (orderId: string, status: 'pending' | 'completed' | 'cancelled') => {
    const updatedOrders = orders.map(order =>
      order.orderId === orderId ? { ...order, status } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem('petluditos-orders', JSON.stringify(updatedOrders));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Panel de Administración</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer">
            <i className="ri-close-line text-xl text-gray-600"></i>
          </button>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 p-4">
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('products')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'products' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="ri-store-line mr-2"></i>
                Productos
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'orders' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="ri-shopping-bag-line mr-2"></i>
                Pedidos ({orders.filter(o => o.status === 'pending').length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'analytics' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
              >
                <i className="ri-bar-chart-line mr-2"></i>
                Estadísticas
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {activeTab === 'products' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Gestión de Productos</h3>
                  <button
                    onClick={() => setIsAddingProduct(true)}
                    className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                  >
                    <i className="ri-add-line mr-2"></i>
                    Agregar Producto
                  </button>
                </div>

                {isAddingProduct && (
                  <div className="bg-gray-50 p-6 rounded-lg mb-6">
                    <h4 className="text-lg font-semibold mb-4">
                      {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
                    </h4>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Nombre del producto"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="text"
                        placeholder="Marca"
                        value={newProduct.brand}
                        onChange={(e) => setNewProduct({...newProduct, brand: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="number"
                        placeholder="Precio"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="number"
                        placeholder="Precio original"
                        value={newProduct.originalPrice}
                        onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-2 focus:ring-orange-500"
                      />
                      <select
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 pr-8"
                      >
                        <option value="">Categoría</option>
                        <option value="alimento-perro">Alimento para Perro</option>
                        <option value="alimento-gato">Alimento para Gato</option>
                        <option value="otros-animales">Otros Animales</option>
                        <option value="jugueteria">Juguetería</option>
                        <option value="accesorios">Accesorios</option>
                        <option value="farmacia">Farmacia</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Stock"
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                        className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <input
                      type="url"
                      placeholder="URL de imagen"
                      value={newProduct.image}
                      onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 mb-4"
                    />
                    <textarea
                      placeholder="Descripción del producto"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500 mb-4"
                      rows={3}
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={saveProduct}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                      >
                        {editingProduct ? 'Actualizar' : 'Guardar'}
                      </button>
                      <button
                        onClick={() => {
                          setIsAddingProduct(false);
                          setEditingProduct(null);
                          setNewProduct({
                            name: '', price: '', originalPrice: '', image: '', category: '', brand: '', stock: '', description: ''
                          });
                        }}
                        className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid gap-4">
                  {products.map(product => (
                    <div key={product.id} className="bg-white border rounded-lg p-4 flex items-center space-x-4">
                      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                      <div className="flex-1">
                        <h4 className="font-semibold">{product.name}</h4>
                        <p className="text-sm text-gray-600">{product.brand} - {product.category}</p>
                        <p className="text-green-600 font-bold">${product.price} (Stock: {product.stock})</p>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => editProduct(product)}
                          className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded font-medium transition-colors cursor-pointer"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
                          className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded font-medium transition-colors cursor-pointer"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Gestión de Pedidos</h3>
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.orderId} className="bg-white border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold">Pedido #{order.orderId}</h4>
                          <p className="text-sm text-gray-600">{new Date(order.timestamp).toLocaleDateString()} - ${order.total.toFixed(2)}</p>
                        </div>
                        <div className="flex space-x-2">
                          <select
                            value={order.status}
                            onChange={(e) => updateOrderStatus(order.orderId, e.target.value as any)}
                            className={`px-3 py-1 rounded font-medium text-sm border-0 cursor-pointer ${
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              'bg-red-100 text-red-800'
                            }`}
                          >
                            <option value="pending">Pendiente</option>
                            <option value="completed">Completado</option>
                            <option value="cancelled">Cancelado</option>
                          </select>
                        </div>
                      </div>
                      <div className="text-sm">
                        <strong>Productos:</strong>
                        <ul className="mt-1 space-y-1">
                          {order.items.map((item, index) => (
                            <li key={index}>
                              {item.name} - Cantidad: {item.quantity} - ${(item.price * item.quantity).toFixed(2)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                  {orders.length === 0 && (
                    <p className="text-gray-600 text-center py-8">No hay pedidos registrados</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Estadísticas</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-blue-900">Total Productos</h4>
                    <p className="text-3xl font-bold text-blue-600">{products.length}</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-green-900">Pedidos Totales</h4>
                    <p className="text-3xl font-bold text-green-600">{orders.length}</p>
                  </div>
                  <div className="bg-yellow-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-yellow-900">Pedidos Pendientes</h4>
                    <p className="text-3xl font-bold text-yellow-600">{orders.filter(o => o.status === 'pending').length}</p>
                  </div>
                  <div className="bg-purple-50 p-6 rounded-lg">
                    <h4 className="text-lg font-semibold text-purple-900">Ingresos Totales</h4>
                    <p className="text-3xl font-bold text-purple-600">
                      ${orders.filter(o => o.status === 'completed').reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
