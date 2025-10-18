import { Menu, X, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartItemCount: number;
}

export const Navbar = ({ currentPage, onNavigate, cartItemCount }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Accueil' },
    { id: 'catalog', label: 'Catalogue' },
    { id: 'cart', label: 'Panier' },
    { id: 'contact', label: 'Contact' }
  ];

  const mobileNavItems = navItems.filter(item => item.id !== 'cart');

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <button
            onClick={() => onNavigate('home')}
            className="text-white font-bold text-xl sm:text-2xl hover:text-blue-100 transition-colors truncate"
          >
            DESTOCK TOUT
          </button>

          <div className="hidden md:flex space-x-4">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? 'bg-white text-blue-700 shadow-md'
                    : 'text-white hover:bg-blue-500'
                }`}
              >
                {item.label}
                {item.id === 'cart' && cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartItemCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => onNavigate('cart')}
              className="relative text-white p-2 hover:bg-blue-500 rounded-md transition-colors"
              aria-label="Panier"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white p-2 hover:bg-blue-500 rounded-md transition-colors"
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-blue-700 border-t border-blue-600">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {mobileNavItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`relative w-full text-left px-3 py-3 rounded-md text-base font-medium transition-all ${
                  currentPage === item.id
                    ? 'bg-white text-blue-700 shadow-md'
                    : 'text-white hover:bg-blue-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
