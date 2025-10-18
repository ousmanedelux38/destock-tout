import { useState } from 'react';
import { Trash2, ShoppingCart, MessageCircle, FileText } from 'lucide-react';
import { CartItem } from '../types/cart';
import { formatPrice } from '../utils/formatters';
import { generateWhatsAppMessage, openWhatsApp } from '../utils/whatsapp';
import { printInvoice } from '../utils/invoice';
import { products, QUANTITY_OPTIONS } from '../data/products';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveFromCart: (productId: number) => void;
  total: number;
}

export const Cart = ({ cart, onUpdateQuantity, onRemoveFromCart, total }: CartProps) => {
  const [showDropdown, setShowDropdown] = useState<Record<number, boolean>>({});
  const [tempQuantities, setTempQuantities] = useState<Record<number, number>>({});

  const getProductCategory = (productId: number) => {
    const product = products.find(p => p.id === productId);
    return product?.category || '';
  };

  const getMinQuantity = (productId: number) => {
    const category = getProductCategory(productId);
    return category === 'Jouets' ? 1 : 100;
  };

  const getMaxQuantity = (productId: number) => {
    const category = getProductCategory(productId);
    return category === 'Jouets' ? 5 : 9999;
  };

  const handleQuantityBlur = (productId: number) => {
    const currentQty = tempQuantities[productId];
    if (currentQty === undefined) return;

    const minQty = getMinQuantity(productId);
    if (currentQty < minQty && currentQty !== 0) {
      onUpdateQuantity(productId, minQty);
    } else if (currentQty > 0) {
      onUpdateQuantity(productId, currentQty);
    }
    setTempQuantities(prev => {
      const newState = { ...prev };
      delete newState[productId];
      return newState;
    });
  };

  const handleWhatsAppOrder = () => {
    const message = generateWhatsAppMessage(cart, total);
    openWhatsApp(message);
  };

  const handlePrintInvoice = () => {
    printInvoice(cart, total);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-16 border border-gray-200">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingCart className="w-16 h-16 text-blue-600" />
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
              Votre panier est vide
            </h2>
            <p className="text-xl text-gray-600 mb-10">
              Découvrez notre catalogue et ajoutez vos produits préférés à prix déstockés
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-2">Mon Panier</h1>
          <p className="text-xl text-gray-600">{cart.length} article{cart.length > 1 ? 's' : ''} dans votre panier</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
              {cart.map(item => (
                <div
                  key={item.productId}
                  className="flex flex-col sm:flex-row items-start sm:items-center p-4 sm:p-6 border-b border-gray-200 hover:bg-gray-50 transition-colors gap-4"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="max-w-full max-h-full object-contain p-2"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                      {item.name}
                    </h3>
                    <p className="text-blue-600 font-medium text-sm sm:text-base">
                      {formatPrice(item.priceTTC)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    <div className="flex items-center space-x-2">
                      <label className="text-xs sm:text-sm text-gray-600">Qté:</label>
                      <div className="relative">
                        <input
                          type="number"
                          min={0}
                          max={getMaxQuantity(item.productId)}
                          step="1"
                          value={tempQuantities[item.productId] !== undefined ? (tempQuantities[item.productId] === 0 ? '' : tempQuantities[item.productId]) : item.quantity}
                          onChange={(e) => {
                            const value = e.target.value;
                            if (value === '') {
                              setTempQuantities(prev => ({ ...prev, [item.productId]: 0 }));
                            } else {
                              const val = parseInt(value);
                              if (!isNaN(val)) {
                                setTempQuantities(prev => ({ ...prev, [item.productId]: val }));
                              }
                            }
                          }}
                          onBlur={() => handleQuantityBlur(item.productId)}
                          onFocus={(e) => {
                            e.target.select();
                            setShowDropdown(prev => ({ ...prev, [item.productId]: true }));
                          }}
                          className="w-20 sm:w-24 px-2 sm:px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          placeholder="Qté"
                        />
                        {getProductCategory(item.productId) !== 'Jouets' && showDropdown[item.productId] && (
                          <div className="absolute z-10 mt-1 w-20 sm:w-24 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                            {QUANTITY_OPTIONS.map(option => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => {
                                  onUpdateQuantity(item.productId, option);
                                  setShowDropdown(prev => ({ ...prev, [item.productId]: false }));
                                }}
                                className="w-full px-2 py-1 text-left hover:bg-blue-50 text-xs font-medium"
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="text-left sm:text-right min-w-[80px] sm:min-w-[100px]">
                      <p className="font-bold text-gray-900 text-sm sm:text-base">
                        {formatPrice(item.priceTTC * item.quantity)}
                      </p>
                    </div>

                    <button
                      onClick={() => onRemoveFromCart(item.productId)}
                      className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                      title="Supprimer"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8 sticky top-24 border border-gray-200">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-8">Résumé</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-lg text-gray-700">
                  <span className="font-medium">Sous-total</span>
                  <span className="font-semibold">{formatPrice(total)}</span>
                </div>
                <div className="border-t-2 border-gray-200 pt-4">
                  <div className="flex justify-between text-2xl font-extrabold">
                    <span className="text-gray-900">Total TTC</span>
                    <span className="text-blue-600">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>Commander via WhatsApp</span>
                </button>

                <button
                  onClick={handlePrintInvoice}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                >
                  <FileText className="w-6 h-6" />
                  <span>Télécharger la facture</span>
                </button>
              </div>

              <div className="mt-8 p-5 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong className="text-blue-700">Note:</strong> Votre commande sera envoyée via WhatsApp. Nous vous confirmerons la disponibilité et les modalités de récupération rapidement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
