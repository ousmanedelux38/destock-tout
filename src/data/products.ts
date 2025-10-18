export interface Product {
  id: number;
  name: string;
  category: string;
  priceTTC: number;
  image: string;
}

export const products: Product[] = [
  // Lessives
  { id: 1, name: "Lenor Lessive Liquide", category: "Lessives", priceTTC: 1.83, image: "/assets/Lenor Lessive Liquide.jpg" },
  { id: 2, name: "Lenor Fresh Air 36 lavages", category: "Lessives", priceTTC: 1.83, image: "/assets/Lenor Fresh Air 36 lavages.jpg" },
  { id: 3, name: "Skip Lessive Liquide", category: "Lessives", priceTTC: 2.22, image: "/assets/Skip Lessive Liquide.jpg" },
  { id: 4, name: "Dash 2en1 Méga Pack 60 lavages", category: "Lessives", priceTTC: 2.22, image: "/assets/Dash 2en1 Méga Pack 60 lavages.jpg" },
  { id: 5, name: "Harpic White Shine", category: "Lessives", priceTTC: 2.22, image: "/assets/Harpic White Shine.jpg" },
  { id: 6, name: "Mr Propre Bouteille 1,3L", category: "Lessives", priceTTC: 1.66, image: "/assets/Mr Propre Bouteille 1,3L.jpg" },
  { id: 7, name: "Ariel Lessive Liquide (Vert)", category: "Lessives", priceTTC: 1.66, image: "/assets/Ariel Lessive Liquide (Vert).jpg" },

  // Soupline / Adoucissants
  { id: 8, name: "Soupline Concentré Bébé (30 lavages)", category: "Soupline / Adoucissants", priceTTC: 1.20, image: "/assets/Soupline Concentré Bébé (30 lavages).jpg" },
  { id: 9, name: "Soflan Ultra", category: "Soupline / Adoucissants", priceTTC: 1.20, image: "/assets/Soflan Ultra.jpg" },
  { id: 10, name: "Lenor Parfum de Bien-être (Rouge)", category: "Soupline / Adoucissants", priceTTC: 1.20, image: "/assets/Lenor Parfum de Bien-être (Rouge).jpg" },
  { id: 11, name: "Lenor Parfum de Bien-être (Orange)", category: "Soupline / Adoucissants", priceTTC: 1.20, image: "/assets/Lenor Parfum de Bien-être (Orange).jpg" },
  { id: 12, name: "Soupline Microcapsules (Bleu)", category: "Soupline / Adoucissants", priceTTC: 1.10, image: "/assets/Soupline Microcapsules (Bleu).jpg" },

  // Pods
  { id: 13, name: "Ariel Pods Méga Pack 44 lavages", category: "Pods", priceTTC: 6.23, image: "/assets/Ariel Pods Méga Pack 44 lavages.jpg" },
  { id: 14, name: "Ariel Pods Boîte (x35)", category: "Pods", priceTTC: 1.22, image: "/assets/Ariel Pods Boîte (x35).jpg" },
  { id: 15, name: "Ariel Pods 25 Lavages", category: "Pods", priceTTC: 2.93, image: "/assets/Ariel Pods 25 Lavages.jpg" },
  { id: 16, name: "Lenor Pods 38 Lavages", category: "Pods", priceTTC: 4.93, image: "/assets/Lenor Pods 38 Lavages.jpg" },
  { id: 17, name: "Dash Pods Ambre & Orchidée (30)", category: "Pods", priceTTC: 3.93, image: "/assets/Dash Pods Ambre & Orchidée (30).jpg" },
  { id: 18, name: "Ariel Pods Pack Vert 38 Lavages", category: "Pods", priceTTC: 6.23, image: "/assets/Ariel Pods Pack Vert 38 Lavages.jpg" },
  { id: 19, name: "Ariel Pods Pack Rouge 30 Lavages", category: "Pods", priceTTC: 6.93, image: "/assets/Ariel Pods Pack Rouge 30 Lavages.jpg" },
  { id: 20, name: "Ariel Pods Pack Bleu 30 Lavages", category: "Pods", priceTTC: 3.22, image: "/assets/Ariel Pods Pack Bleu 30 Lavages.jpg" },

  // Hygiène maison
  { id: 21, name: "Febreze Désodorisant (parfums variés)", category: "Hygiène maison", priceTTC: 2.50, image: "/assets/Febreze Désodorisant (parfums variés).jpg" },
  { id: 22, name: "Harpic Active Fresh WC", category: "Hygiène maison", priceTTC: 0.99, image: "/assets/Harpic Active Fresh WC.jpg" },
  { id: 23, name: "Arun Désodorisant Spray", category: "Hygiène maison", priceTTC: 0.99, image: "/assets/Arun Désodorisant Spray.jpg" },
  { id: 24, name: "Carolin Multi-Surfaces Spray", category: "Hygiène maison", priceTTC: 0.99, image: "/assets/Carolin Multi-Surfaces Spray.jpg" },
  { id: 25, name: "Mr Propre Nettoyant Sol 1,3L", category: "Hygiène maison", priceTTC: 1.22, image: "/assets/Mr Propre Nettoyant Sol 1,3L.jpg" },
  { id: 26, name: "Paic Citron Liquide Vaisselle", category: "Hygiène maison", priceTTC: 1.22, image: "/assets/Paic Citron Liquide Vaisselle.jpg" },
  { id: 27, name: "Cillit Bang Anti-Calcaire", category: "Hygiène maison", priceTTC: 1.22, image: "/assets/Cillit Bang Anti-Calcaire.jpg" },

  // Couches
  { id: 28, name: "Pampers Harmonie T5 (21)", category: "Couches", priceTTC: 5.55, image: "/assets/Pampers Harmonie T5 (21).jpg" },
  { id: 29, name: "Pampers Active Baby T6 (32)", category: "Couches", priceTTC: 4.22, image: "/assets/Pampers Active Baby T6 (32).jpg" },
  { id: 30, name: "Pampers Pants Jumbo Box T7 (52)", category: "Couches", priceTTC: 8.22, image: "/assets/Pampers Pants Jumbo Box T7 (52).jpg" },
  { id: 31, name: "Pampers Baby-Dry T7", category: "Couches", priceTTC: 6.10, image: "/assets/Pampers Baby-Dry T7.jpg" },
  { id: 32, name: "Pampers Harmonie T6 Maxi Pack", category: "Couches", priceTTC: 8.99, image: "/assets/Pampers Harmonie T6 Maxi Pack.jpg" },
  { id: 33, name: "Pampers Active Baby T6 (56)", category: "Couches", priceTTC: 8.22, image: "/assets/Pampers Active Baby T6 (56).jpg" },
  { id: 34, name: "Pampers Baby-Dry T7 Jumbo Box (56)", category: "Couches", priceTTC: 8.99, image: "/assets/Pampers Baby-Dry T7 Jumbo Box (56).jpg" },
  { id: 35, name: "Pampers Baby-Dry T5", category: "Couches", priceTTC: 6.10, image: "/assets/Pampers Baby-Dry T5.jpg" },

  // Shampooings
  { id: 36, name: "L'Oréal Elseve Color Vive", category: "Shampooings", priceTTC: 0.99, image: "/assets/L'Oréal Elseve Color Vive.jpg" },
  { id: 37, name: "L'Oréal Elseve Nutri-Gloss", category: "Shampooings", priceTTC: 0.99, image: "/assets/L'Oréal Elseve Nutri-Gloss.jpg" },
  { id: 38, name: "Garnier Ultra Doux", category: "Shampooings", priceTTC: 1.96, image: "/assets/Garnier Ultra Doux.jpg" },
  { id: 39, name: "Head & Shoulders Coco", category: "Shampooings", priceTTC: 1.96, image: "/assets/Head & Shoulders Coco.jpg" },
  { id: 40, name: "Fa Huile d'Argan", category: "Shampooings", priceTTC: 0.99, image: "/assets/Fa Huile d'Argan.jpg" },
  { id: 41, name: "Fa Amazonia", category: "Shampooings", priceTTC: 0.99, image: "/assets/Fa Amazonia.jpg" },

  // Gels douche
  { id: 42, name: "Tahiti Citron", category: "Gels douche", priceTTC: 0.99, image: "/assets/Tahiti Citron.jpg" },
  { id: 43, name: "Tahiti Grenade", category: "Gels douche", priceTTC: 0.99, image: "/assets/Tahiti Grenade.jpg" },
  { id: 44, name: "Tahiti Coco", category: "Gels douche", priceTTC: 0.99, image: "/assets/Tahiti Coco.jpg" },
  { id: 45, name: "Le Petit Marseillais Agrumes", category: "Gels douche", priceTTC: 1.00, image: "/assets/Le Petit Marseillais Agrumes.jpg" },
  { id: 46, name: "Le Petit Marseillais Fruits", category: "Gels douche", priceTTC: 1.00, image: "/assets/Le Petit Marseillais Fruits.jpg" },
  { id: 47, name: "Ushuaïa Délassant Lavande", category: "Gels douche", priceTTC: 1.00, image: "/assets/Ushuaïa Délassant Lavande.jpg" },
  { id: 48, name: "Ushuaïa Vanille", category: "Gels douche", priceTTC: 1.00, image: "/assets/Ushuaïa Vanille.jpg" },
  { id: 49, name: "Ushuaïa Hydratant", category: "Gels douche", priceTTC: 1.00, image: "/assets/Ushuaïa Hydratant.jpg" },
  { id: 50, name: "Instituto Español Avena", category: "Gels douche", priceTTC: 1.12, image: "/assets/Instituto Español Avena.jpg" },

  // Déodorants
  { id: 51, name: "Sanex", category: "Déodorants", priceTTC: 1.40, image: "/assets/Sanex.jpg" },
  { id: 52, name: "Nivea body", category: "Déodorants", priceTTC: 1.70, image: "/assets/Nivea body.jpg" },
  { id: 53, name: "Axe fresh", category: "Déodorants", priceTTC: 1.30, image: "/assets/Axe fresh.jpg" },
  { id: 54, name: "Fa parfum", category: "Déodorants", priceTTC: 1.40, image: "/assets/Fa parfum.jpg" },
  { id: 55, name: "Rexona", category: "Déodorants", priceTTC: 1.90, image: "/assets/Rexona.jpg" },

  // Jouets
  { id: 56, name: "Paillette de lego Classique", category: "Jouets", priceTTC: 300.00, image: "/assets/Paillette de lego Classique.jpg" },
  { id: 57, name: "palette big lego", category: "Jouets", priceTTC: 250.00, image: "/assets/palette big lego.jpg" },
  { id: 58, name: "Palette mixte", category: "Jouets", priceTTC: 300.00, image: "/assets/Palette mixte.jpg" },
  { id: 59, name: "Palette garçons", category: "Jouets", priceTTC: 250.00, image: "/assets/Palette garçons.jpg" },
  { id: 60, name: "Palette fille", category: "Jouets", priceTTC: 250.00, image: "/assets/Palette fille.jpg" },
];

export const QUANTITY_OPTIONS = [100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];

export const categories = [
  "Toutes",
  "Lessives",
  "Soupline / Adoucissants",
  "Pods",
  "Hygiène maison",
  "Couches",
  "Shampooings",
  "Gels douche",
  "Déodorants",
  "Jouets"
];

export const companyInfo = {
  name: "DESTOCK TOUT",
  address: "33 Avenue Georges Clemenceau 33-35, 93420 Villepinte, France",
  siren: "532 699 402",
  siret: "532 699 402 00014",
  tva: "FR35532699402",
  whatsapp: "+33787202142",
  whatsappDisplay: "+33 7 87 20 21 42"
};

export const MIN_ORDER_QUANTITY = 100;
