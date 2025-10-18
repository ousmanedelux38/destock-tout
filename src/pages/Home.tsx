import { Package, Sparkles, MessageCircle, Award } from 'lucide-react';
import { products, categories } from '../data/products';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home = ({ onNavigate }: HomeProps) => {
  const featuredProducts = products.slice(0, 6).map(p => ({
    ...p,
    displayPrice: p.priceTTC * 100,
    displayQuantity: 100
  }));
  const topCategories = categories.filter(c => c !== 'Toutes').slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      <div className="relative text-white overflow-hidden" style={{
        backgroundImage: "url('/assets/background.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}>
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-white opacity-20 rounded-full blur-xl"></div>
                <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-full border-2 border-white/20">
                  <Package className="w-24 h-24 text-white" />
                </div>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold mb-6 tracking-tight">
              DESTOCK TOUT
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl mb-4 text-blue-100 font-medium px-4">
              Vos produits du quotidien à prix déstockés
            </p>

            <p className="text-base sm:text-lg md:text-xl mb-4 text-blue-100/90 max-w-2xl mx-auto px-4">
              Plus de 60 produits de grandes marques jusqu'à -70% toute l'année
            </p>

            <div className="bg-white/10 backdrop-blur-md border-2 border-white/30 rounded-xl p-6 max-w-2xl mx-auto mb-10">
              <p className="text-lg sm:text-xl font-semibold text-white">
                ⚠️ Commande minimum : 100 articles
              </p>
              <p className="text-sm sm:text-base text-blue-100 mt-2">
                Les jouets sont vendus par palette (maximum 5 palettes par commande)
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => onNavigate('catalog')}
                className="group bg-white text-blue-600 hover:bg-blue-50 font-bold text-xl px-10 py-5 rounded-xl shadow-2xl transform transition-all hover:scale-105 hover:shadow-blue-500/50 flex items-center gap-3"
              >
                <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Découvrir le catalogue
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="group bg-blue-500/20 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-blue-500/30 font-bold text-xl px-10 py-5 rounded-xl transform transition-all hover:scale-105 flex items-center gap-3"
              >
                <MessageCircle className="w-6 h-6" />
                Nous contacter
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-20">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl shadow-xl p-8 md:p-12 mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Pourquoi choisir DESTOCK TOUT ?
              </h2>
              <div className="max-w-4xl mx-auto space-y-4 text-lg text-gray-700 leading-relaxed">
                <p className="font-semibold text-xl text-blue-700">
                  Oubliez les entrepôts poussiéreux et les annonces douteuses !
                </p>
                <p>
                  Ici, c'est du surstock 100% fiable : palettes fraîches, sources légitimes et offres de folie.
                </p>
                <p>
                  Que vous soyez side hustler, revendeur ou chasseur de bonnes affaires, on a tout ce qu'il vous faut pour booster votre business !
                </p>
                <p className="font-semibold text-blue-700">
                  Des retours de grandes enseignes aux produits retirés des rayons, la marchandise est là, à saisir !
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                <img
                  src="/assets/temoignage1.jpg"
                  alt="Témoignage client 1"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                <img
                  src="/assets/temoignage2.jpg"
                  alt="Témoignage client 2"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                <img
                  src="/assets/temoignage3.jpg"
                  alt="Témoignage client 3"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Nos catégories populaires
            </h2>
            <p className="text-xl text-gray-600">
              Trouvez rapidement ce dont vous avez besoin
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {topCategories.map((category, index) => {
              const colors = [
                'from-red-500 to-pink-600',
                'from-blue-500 to-cyan-600',
                'from-green-500 to-emerald-600',
                'from-purple-500 to-indigo-600'
              ];

              return (
                <button
                  key={category}
                  onClick={() => onNavigate('catalog')}
                  className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${colors[index]} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                  <div className="relative p-8 text-center">
                    <Award className="w-12 h-12 text-white mx-auto mb-3" />
                    <h3 className="text-lg font-bold text-white">{category}</h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Produits en vedette
            </h2>
            <p className="text-xl text-gray-600">
              Sélection de nos meilleures offres
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredProducts.map(product => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md overflow-hidden transform transition-all hover:scale-105 hover:shadow-xl border border-gray-100"
              >
                <div className="h-32 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative">
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      PROMO
                    </div>
                    <img
                      src={encodeURI(product.image)}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain p-4"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        if (target.parentElement) {
                          target.parentElement.innerHTML = `
                            <div class="text-gray-400 text-center p-4">
                              <svg class="w-10 h-10 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM9 9a1 1 0 112 0v4a1 1 0 11-2 0V9zm1-5a1 1 0 100 2 1 1 0 000-2z"/>
                              </svg>
                              <div class="text-sm font-medium">${product.name}</div>
                            </div>
                          `;
                        }
                      }}
                    />
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 h-10">
                    {product.name}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-blue-600">
                      {product.displayPrice.toFixed(2)} €
                    </p>
                    <p className="text-xs text-gray-500">
                      Pour {product.displayQuantity} unités
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate('catalog')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg transform transition-all hover:scale-105"
            >
              Voir tous les produits
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl shadow-2xl p-12 text-white text-center">
          <MessageCircle className="w-20 h-20 mx-auto mb-6 opacity-90" />
          <h2 className="text-4xl font-bold mb-4">
            Commandez facilement via WhatsApp
          </h2>
          <p className="text-xl mb-8 text-green-100 max-w-2xl mx-auto">
            Ajoutez vos produits au panier, cliquez sur "Commander" et finalisez votre achat
            directement sur WhatsApp en quelques secondes
          </p>
          <button
            onClick={() => onNavigate('catalog')}
            className="bg-white text-green-600 hover:bg-green-50 font-bold text-xl px-10 py-4 rounded-xl shadow-lg transform transition-all hover:scale-105"
          >
            Commencer mes achats
          </button>
        </div>
      </div>
    </div>
  );
};
