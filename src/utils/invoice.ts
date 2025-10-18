import jsPDF from 'jspdf';
import { CartItem } from '../types/cart';
import { companyInfo } from '../data/products';
import { formatPrice, generateInvoiceNumber, formatDate } from './formatters';

export const generatePDFInvoice = (cart: CartItem[], total: number) => {
  const invoiceNumber = generateInvoiceNumber();
  const invoiceDate = formatDate(new Date());

  const doc = new jsPDF();

  const primaryColor = [37, 99, 235];
  const textColor = [51, 51, 51];
  const lightGray = [229, 231, 235];

  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text(companyInfo.name, 15, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(companyInfo.address, 15, 28);
  doc.text(`SIREN: ${companyInfo.siren}`, 15, 33);

  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('FACTURE', 150, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`N° ${invoiceNumber}`, 150, 28);
  doc.text(`Date: ${invoiceDate}`, 150, 33);

  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(9);
  const legalInfoY = 50;
  doc.text(`SIRET du siège social: ${companyInfo.siret}`, 15, legalInfoY);
  doc.text(`N° de TVA: ${companyInfo.tva}`, 15, legalInfoY + 5);
  doc.text(`Tél: ${companyInfo.whatsappDisplay}`, 15, legalInfoY + 10);

  const tableStartY = 70;
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(15, tableStartY, 180, 8, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Produit', 20, tableStartY + 5.5);
  doc.text('Qté', 120, tableStartY + 5.5);
  doc.text('P.U. TTC', 145, tableStartY + 5.5);
  doc.text('Total TTC', 175, tableStartY + 5.5);

  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  let currentY = tableStartY + 12;
  const lineHeight = 8;

  cart.forEach((item, index) => {
    if (currentY > 270) {
      doc.addPage();
      currentY = 20;
    }

    if (index % 2 === 0) {
      doc.setFillColor(249, 250, 251);
      doc.rect(15, currentY - 5, 180, lineHeight, 'F');
    }

    const productName = item.name.length > 50 ? item.name.substring(0, 47) + '...' : item.name;
    doc.text(productName, 20, currentY);
    doc.text(item.quantity.toString(), 125, currentY);
    doc.text(formatPrice(item.priceTTC), 147, currentY);
    doc.text(formatPrice(item.priceTTC * item.quantity), 177, currentY);

    currentY += lineHeight;
  });

  currentY += 5;
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setLineWidth(0.5);
  doc.line(120, currentY, 195, currentY);

  currentY += 8;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('TOTAL TTC:', 125, currentY);
  doc.text(formatPrice(total), 177, currentY);

  currentY += 15;

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.text('MODALIT\u00c9S DE PAIEMENT', 15, currentY);

  currentY += 6;
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  const paymentText = [
    '\u2022 Un acompte de 60 % est obligatoire avant exp\u00e9dition.',
    '\u2022 Le client peut \u00e9galement r\u00e9gler la totalit\u00e9 TTC pour acc\u00e9l\u00e9rer le processus.',
    '\u2022 Paiement uniquement par virement bancaire instantan\u00e9.',
    '\u2022 Confirmation obligatoire par capture d\u2019\u00e9cran WhatsApp apr\u00e8s paiement.',
    '',
    'Modalit\u00e9s de paiement :',
    '\u2022 Virement bancaire (coordonn\u00e9es ci-dessous)',
    '',
  '\u2022 Après le règlement, merci d\'envoyer une capture d\'écran de confirmation par WhatsApp pour validation immédiate.'
  ];

  paymentText.forEach(line => {
    doc.text(line, 15, currentY);
    currentY += 4;
  });

  currentY += 5;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Observations :', 15, currentY);
  currentY += 5;
  doc.setFont('helvetica', 'normal');
  doc.text('\u2022 Livraison pr\u00e9vue sous 3 \u00e0 5 jours ouvr\u00e9s apr\u00e8s r\u00e9ception de l\u2019acompte', 15, currentY);

  try {
    const stampImg = new Image();
    stampImg.src = '/b4e04dcb-ca85-4afe-96a8-160f3e9a830c.JPG';
    doc.addImage(stampImg, 'JPEG', 150, 95, 40, 40);
  } catch {
    console.log('Stamp image not loaded');
  }

  const footerY = 280;
  doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.setLineWidth(0.3);
  doc.line(15, footerY, 195, footerY);

  doc.setTextColor(107, 114, 128);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Merci de votre commande !', 105, footerY + 5, { align: 'center' });
  doc.text(`${companyInfo.name} - ${companyInfo.address}`, 105, footerY + 9, { align: 'center' });
  doc.text(`SIREN: ${companyInfo.siren} | SIRET: ${companyInfo.siret} | TVA: ${companyInfo.tva}`, 105, footerY + 13, { align: 'center' });

  return doc;
};

export const downloadInvoice = (cart: CartItem[], total: number) => {
  const doc = generatePDFInvoice(cart, total);
  const invoiceNumber = generateInvoiceNumber();
  doc.save(`Facture_${invoiceNumber}.pdf`);
};

export const printInvoice = downloadInvoice;
