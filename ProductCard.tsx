'use client';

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
  stock?: number;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const handleAddToCart = () => {
    onAddToCart(product);
    
    // Mostrar notificación visual
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50';
    notification.textContent = 'Producto agregado al carrito';
    document.body.appendChild(notification);
    
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 2000);
  };

  return (
    <div className=\"bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105\">
      <img 
        src={product.image}
        alt={product.name}
        className=\"w-full h-64 object-cover object-top\"
      />
      <div className=\"p-6\">
        <div className=\"flex items-center justify-between mb-2\">
          <span className=\"text-sm font-medium text-orange-600 bg-orange-50 px-3 py-1 rounded-full\">
            {product.brand}
          </span>
          <div className=\"flex items-center space-x-1\">
            <i className=\"ri-star-fill text-yellow-400\"></i>
            <span className=\"text-sm text-gray-600\">{product.rating}</span>
            <span className=\"text-sm text-gray-400\">({product.reviews})</span>
          </div>
        </div>
        <h3 className=\"text-xl font-bold text-gray-900 mb-2\">{product.name}</h3>
        <div className=\"flex items-center space-x-2 mb-4\">
          <span className=\"text-2xl font-bold text-green-600\">${product.price}</span>
          <span className=\"text-lg text-gray-400 line-through\">${product.originalPrice}</span>
        </div>
        {product.stock !== undefined && (
          <p className=\"text-sm text-gray-600 mb-2\">Stock: {product.stock} unidades</p>
        )}
        <button 
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className={`w-full font-semibold py-3 px-4 rounded-lg transition-colors whitespace-nowrap cursor-pointer \${
            product.stock === 0 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-orange-600 hover:bg-orange-700 text-white'
          }`}
        >
          {product.stock === 0 ? 'Sin Stock' : 'Agregar al Carrito'}
        </button>
      </div>
    </div>
  );
}