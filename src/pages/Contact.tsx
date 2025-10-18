import { MapPin, Phone, FileText, MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/products';

export const Contact = () => {
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${companyInfo.whatsapp}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Contactez-nous</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Nos coordonnées
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Adresse</h3>
                  <p className="text-gray-600">
                    {companyInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
                  <p className="text-gray-600 mb-2">
                    {companyInfo.whatsappDisplay}
                  </p>
                  <button
                    onClick={handleWhatsAppClick}
                    className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Contacter sur WhatsApp</span>
                  </button>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">SIRET</h3>
                  <p className="text-gray-600">
                    {companyInfo.siret}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Horaires et informations
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Comment commander ?
                </h3>
                <ol className="list-decimal list-inside text-gray-700 space-y-2">
                  <li>Parcourez notre catalogue</li>
                  <li>Ajoutez vos produits au panier</li>
                  <li>Cliquez sur "Commander via WhatsApp"</li>
                  <li>Confirmez votre commande par message</li>
                </ol>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Pourquoi WhatsApp ?
                </h3>
                <p className="text-gray-700">
                  Pour une communication rapide et directe. Vous pouvez poser vos questions,
                  confirmer votre commande et recevoir des mises à jour en temps réel.
                </p>
              </div>

              <div className="p-4 bg-yellow-50 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Facture
                </h3>
                <p className="text-gray-700">
                  Une facture peut être générée directement depuis votre panier.
                  Cliquez sur "Obtenir la facture" pour l'imprimer ou l'enregistrer en PDF.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Prêt à commander ?
          </h2>
          <p className="text-xl mb-6">
            Découvrez nos produits à prix déstockés
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-8 rounded-lg transition-colors inline-flex items-center space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Contacter maintenant</span>
          </button>
        </div>
      </div>
    </div>
  );
};
