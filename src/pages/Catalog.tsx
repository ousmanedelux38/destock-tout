import { useState } from 'react';
import { Search, Plus, Check } from 'lucide-react';
import { products, categories, QUANTITY_OPTIONS } from '../data/products';
import { Product } from '../data/products';
import { formatPrice } from '../utils/formatters';

interface CatalogProps {
  onAddToCart: (product: Product, quantity: number) => void;
}

export const Catalog = ({ onAddToCart }: CatalogProps) => {
  const [selectedCategory, setSelectedCategory] = useState('Toutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [addedItems, setAddedItems] = useState<Record<number, boolean>>({});
  const [showDropdown, setShowDropdown] = useState<Record<number, boolean>>({});

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'Toutes' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getMinQuantity = (product: Product) => {
    return product.category === 'Jouets' ? 1 : 100;
  };

  const getMaxQuantity = (product: Product) => {
    return product.category === 'Jouets' ? 5 : 9999;
  };

  const handleQuantityChange = (product: Product, value: string) => {
    if (value === '') {
      setQuantities(prev => ({ ...prev, [product.id]: 0 }));
      return;
    }
    const quantity = parseInt(value);
    if (isNaN(quantity)) return;

    const maxQty = getMaxQuantity(product);
    setQuantities(prev => ({ ...prev, [product.id]: Math.min(Math.max(0, quantity), maxQty) }));
  };

  const handleQuantityBlur = (product: Product) => {
    const currentQty = quantities[product.id] || 0;
    const minQty = getMinQuantity(product);
    if (currentQty < minQty && currentQty !== 0) {
      setQuantities(prev => ({ ...prev, [product.id]: minQty }));
    }
  };

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || getMinQuantity(product);
    const minQty = getMinQuantity(product);

    if (quantity < minQty) {
      alert(`La quantité minimum est de ${minQty}`);
      return;
    }

    if (quantity === 0) {
      return;
    }

    onAddToCart(product, quantity);
    setQuantities(prev => ({ ...prev, [product.id]: getMinQuantity(product) }));

    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3 px-4">Notre Catalogue</h1>
          <p className="text-lg sm:text-xl text-gray-600 px-4">Découvrez nos 60+ produits à prix déstockés</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                Catégorie
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-5 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-medium transition-all"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">
                Rechercher
              </label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nom du produit..."
                  className="w-full pl-14 pr-5 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div className="text-lg font-semibold text-gray-700">
            {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
          </div>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Effacer la recherche
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl border border-gray-100"
            >
              <div className="relative h-56 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
                <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  DÉSTOCKAGE
                </div>
                <img
                  src={encodeURI(product.image)}
                  alt={product.name}
                  className="max-h-full max-w-full object-contain p-4"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `
                      <div class="text-gray-400 text-center p-4">
                        <svg class="w-20 h-20 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 9a1 1 0 112 0v4a1 1 0 11-2 0V9zm1-5a1 1 0 100 2 1 1 0 000-2z"/>
                        </svg>
                        <div class="text-sm font-medium">${product.name}</div>
                      </div>
                    `;
                  }}
                />
              </div>

              <div className="p-5">
                <div className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wide">
                  {product.category}
                </div>

                <h3 className="font-bold text-gray-900 mb-3 h-12 line-clamp-2 text-lg">
                  {product.name}
                </h3>

                <div className="text-3xl font-extrabold text-blue-600 mb-5">
                  {formatPrice(product.priceTTC)}
                </div>

                <div className="flex flex-col space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <input
                        type="number"
                        min={0}
                        max={getMaxQuantity(product)}
                        step="1"
                        value={quantities[product.id] === 0 ? '' : (quantities[product.id] || getMinQuantity(product))}
                        onChange={(e) => handleQuantityChange(product, e.target.value)}
                        onBlur={() => handleQuantityBlur(product)}
                        onFocus={(e) => {
                          e.target.select();
                          setShowDropdown(prev => ({ ...prev, [product.id]: true }));
                        }}
                        className="w-24 px-3 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-semibold text-center"
                        placeholder="Qté"
                      />
                      {product.category !== 'Jouets' && showDropdown[product.id] && (
                        <div className="absolute z-10 mt-1 w-24 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                          {QUANTITY_OPTIONS.map(option => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => {
                                setQuantities(prev => ({ ...prev, [product.id]: option }));
                                setShowDropdown(prev => ({ ...prev, [product.id]: false }));
                              }}
                              className="w-full px-3 py-2 text-left hover:bg-blue-50 text-sm font-medium"
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`flex-1 font-bold py-3 px-4 rounded-lg transition-all flex items-center justify-center space-x-2 ${
                        addedItems[product.id]
                          ? 'bg-green-500 text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {addedItems[product.id] ? (
                        <>
                          <Check className="w-5 h-5" />
                          <span>Ajouté</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-5 h-5" />
                          <span>Ajouter</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">
                    {product.category === 'Jouets' ? 'Max. 5 palettes' : 'Min. 100 unités'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
};
