import { CartItem } from '../types/cart';
import { companyInfo } from '../data/products';
import { formatPrice } from './formatters';

export const generateWhatsAppMessage = (cart: CartItem[], total: number): string => {
  let message = 'Bonjour DESTOCK TOUT,\n\n';
  message += 'Je souhaite passer commande pour les articles suivants :\n\n';
  message += '━━━━━━━━━━━━━━━━━━━━━━━━\n';
  message += '*📦 MA COMMANDE*\n';
  message += '━━━━━━━━━━━━━━━━━━━━━━━━\n\n';

  cart.forEach((item, index) => {
    const lineTotal = item.priceTTC * item.quantity;
    message += `${index + 1}. *${item.name}*\n`;
    message += `   Quantité: ${item.quantity}\n`;
    message += `   Prix unitaire: ${formatPrice(item.priceTTC)}\n`;
    message += `   Sous-total: ${formatPrice(lineTotal)}\n\n`;
  });

  message += '━━━━━━━━━━━━━━━━━━━━━━━━\n';
  message += `*💰 MONTANT TOTAL TTC: ${formatPrice(total)}*\n`;
  message += '━━━━━━━━━━━━━━━━━━━━━━━━\n\n';

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  message += `📊 Récapitulatif:\n`;
  message += `• Nombre d'articles: ${itemCount}\n`;
  message += `• Nombre de références: ${cart.length}\n`;
  message += `• Total à payer: ${formatPrice(total)}\n\n`;

  message += 'Merci de me confirmer la disponibilité et les modalités de récupération.\n\n';
  message += 'Cordialement';

  return message;
};

export const openWhatsApp = (message: string) => {
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${companyInfo.whatsapp}?text=${encodedMessage}`;
  window.open(url, '_blank');
};
