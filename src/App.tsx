import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Cart } from './pages/Cart';
import { Contact } from './pages/Contact';
import { useCart } from './hooks/useCart';
import { Product } from './data/products';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const { cart, addToCart, updateQuantity, removeFromCart, getTotal, getUniqueItemCount } = useCart();

  const handleAddToCart = (product: Product, quantity: number) => {
    addToCart(
      {
        productId: product.id,
        name: product.name,
        priceTTC: product.priceTTC,
        image: product.image
      },
      quantity
    );
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'catalog':
        return <Catalog onAddToCart={handleAddToCart} />;
      case 'cart':
        return (
          <Cart
            cart={cart}
            onUpdateQuantity={updateQuantity}
            onRemoveFromCart={removeFromCart}
            total={getTotal()}
          />
        );
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        cartItemCount={getUniqueItemCount()}
      />
      {renderPage()}
    </div>
  );
}

export default App;
