# DESTOCK TOUT - Site E-commerce avec Commande WhatsApp

Site e-commerce pour DESTOCK TOUT permettant la vente de produits déstockés avec commande via WhatsApp et génération de factures PDF professionnelles.

## Informations Entreprise

- **Nom**: DESTOCK TOUT
- **Adresse**: 33 Avenue Georges Clemenceau 33-35, 93420 Villepinte, France
- **SIREN**: 532 699 402
- **SIRET du siège social**: 532 699 402 00014
- **N° de TVA**: FR35532699402
- **WhatsApp**: +33 7 87 20 21 42

## Fonctionnalités

- **Catalogue de 55 produits** avec filtres par catégorie et recherche texte
- **Panier intelligent** avec gestion flexible des quantités (minimum 100 unités pour produits standards, 1-5 pour jouets/palettes)
- **Menu déroulant de quantités** avec options prédéfinies (100, 120, 140...)
- **Commande via WhatsApp** avec message formaté automatiquement et professionnel
- **Génération de factures PDF** avec modalités de paiement détaillées et cachet d'entreprise
- **Menu hamburger mobile** pour navigation optimale sur smartphone
- **Persistance du panier** via localStorage
- **Interface responsive** optimisée pour mobile, tablette et desktop
- **Design moderne** avec image de fond transparente à l'accueil

## Structure du Projet

```
src/
├── components/         # Composants réutilisables
│   └── Navbar.tsx     # Navigation principale avec menu hamburger mobile
├── pages/             # Pages de l'application
│   ├── Home.tsx       # Page d'accueil avec fond d'image et produits vedettes
│   ├── Catalog.tsx    # Catalogue complet avec menu déroulant quantités
│   ├── Cart.tsx       # Panier et résumé
│   └── Contact.tsx    # Page de contact
├── data/              # Données de l'application
│   └── products.ts    # Produits, catégories, options quantités et infos entreprise
├── hooks/             # Hooks React personnalisés
│   └── useCart.ts     # Gestion complète du panier
├── types/             # Types TypeScript
│   └── cart.ts        # Types pour le panier
└── utils/             # Fonctions utilitaires
    ├── formatters.ts  # Formatage prix, dates, numéros
    ├── whatsapp.ts    # Messages WhatsApp
    └── invoice.ts     # Génération de factures PDF avec modalités de paiement
```

## Catégories de Produits

1. **Lessives** (7 produits) - Min. 100 unités
2. **Soupline / Adoucissants** (5 produits) - Min. 100 unités
3. **Pods** (8 produits) - Min. 100 unités
4. **Hygiène maison** (7 produits) - Min. 100 unités
5. **Couches** (8 produits) - Min. 100 unités
6. **Shampooings** (6 produits) - Min. 100 unités
7. **Gels douche** (9 produits) - Min. 100 unités
8. **Jouets** (5 palettes) - Vendus à l'unité (max. 5 palettes)

**Total: 55 produits**

## Configuration des Images

### Images de Produits

Toutes les images de produits doivent être placées dans le dossier `public/assets/` avec le **nom exact du produit**.

#### Structure des dossiers

```
public/
├── assets/
│   ├── Lenor Lessive Liquide.jpg
│   ├── Skip Lessive Liquide.jpg
│   ├── Ariel Pods Méga Pack 44 lavages.jpg
│   ├── Paillette de lego Classique.jpg
│   ├── palette big lego.jpg
│   └── ... (autres images)
└── b4e04dcb-ca85-4afe-96a8-160f3e9a830c.JPG  # Cachet entreprise
```

#### Taille et Format des Images de Produits

- **Format**: JPG ou PNG
- **Dimensions recommandées**: 500x500px à 800x800px (format carré de préférence)
- **Poids maximum**: 200KB par image pour chargement rapide
- **Fond**: Blanc ou transparent
- **Qualité**: Nette et bien éclairée
- **Résolution**: 72 DPI minimum

#### Nommage des Fichiers

**IMPORTANT**: Le nom du fichier doit correspondre **exactement** au nom du produit dans `src/data/products.ts`.

Exemples:
- Produit: `"Lenor Lessive Liquide"` → Fichier: `Lenor Lessive Liquide.jpg`
- Produit: `"Paillette de lego Classique"` → Fichier: `Paillette de lego Classique.jpg`
- Produit: `"Head & Shoulders Coco"` → Fichier: `Head & Shoulders Coco.jpg`

### Image de Fond de l'Accueil

L'image de fond de la page d'accueil est configurée dans `src/pages/Home.tsx`.

#### Spécifications

- **Dimensions recommandées**: 1920x1080px minimum (format paysage)
- **Poids**: 500KB maximum pour chargement rapide
- **Format**: JPG (JPEG optimisé)
- **Qualité**: Haute résolution pour éviter le flou
- **Type d'image**: Photo professionnelle, épurée, pas trop chargée

#### Comment modifier l'image de fond

Ouvrez `src/pages/Home.tsx` et modifiez l'URL à la ligne 14:

```typescript
backgroundImage: `url('https://images.pexels.com/photos/VOTRE-IMAGE.jpeg?auto=compress&cs=tinysrgb&w=1920')`
```

**Options**:
1. **Utiliser une URL externe** (Pexels, Unsplash, etc.)
2. **Utiliser une image locale**: Placez l'image dans `public/` et utilisez:
   ```typescript
   backgroundImage: `url('/votre-image-accueil.jpg')`
   ```

### Cachet d'Entreprise (Facture PDF)

Le cachet apparaît sur les factures PDF générées.

#### Spécifications

- **Fichier actuel**: `public/b4e04dcb-ca85-4afe-96a8-160f3e9a830c.JPG`
- **Dimensions recommandées**: 300x300px (format carré)
- **Poids**: 100KB maximum
- **Format**: JPG ou PNG
- **Fond**: Transparent (PNG) ou blanc

#### Comment changer le cachet

**Option 1** (Recommandée): Remplacez le fichier existant en gardant le même nom

**Option 2**: Utilisez un nouveau nom et modifiez `src/utils/invoice.ts` ligne 119:

```typescript
stampImg.src = '/votre-nouveau-cachet.jpg';
```

## Configuration des Quantités

### Quantité Minimale de Commande

La quantité minimale est de **100 unités** pour tous les produits sauf les jouets.

#### Modifier la quantité minimale globale

Éditez `src/data/products.ts`:

```typescript
export const MIN_ORDER_QUANTITY = 100; // ← Changez cette valeur
```

Ensuite, mettez à jour les fonctions `getMinQuantity()` dans:
- `src/pages/Catalog.tsx` (lignes 14-16)
- `src/pages/Cart.tsx` (lignes 25-28)

### Menu Déroulant des Quantités

Les options du menu déroulant sont configurées dans `src/data/products.ts`:

```typescript
export const QUANTITY_OPTIONS = [100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];
```

#### Comment modifier les options

Ajoutez ou supprimez des valeurs dans le tableau:

```typescript
export const QUANTITY_OPTIONS = [100, 150, 200, 250, 300, 500, 1000];
```

**Note**: L'utilisateur peut aussi saisir manuellement n'importe quelle quantité (101, 102, 237, etc.)

### Règles de Quantité par Catégorie

#### Produits Standards (Lessives, Pods, etc.)
- **Minimum**: 100 unités
- **Maximum**: 9999 unités
- **Saisie libre**: Oui, n'importe quel nombre ≥ 100
- **Menu déroulant**: Oui

#### Jouets/Palettes
- **Minimum**: 1 palette
- **Maximum**: 5 palettes
- **Saisie libre**: Oui, de 1 à 5
- **Menu déroulant**: Non

#### Comment changer les règles

Modifiez les fonctions dans `src/pages/Catalog.tsx`:

```typescript
const getMinQuantity = (product: Product) => {
  return product.category === 'Jouets' ? 1 : 100; // ← Changez ces valeurs
};

const getMaxQuantity = (product: Product) => {
  return product.category === 'Jouets' ? 5 : 9999; // ← Changez ces valeurs
};
```

## Produits en Vedette sur l'Accueil

Les 6 premiers produits du catalogue apparaissent en vedette sur la page d'accueil.

### Affichage des Prix

Les prix affichés sont **en centaines d'euros** (prix de gros pour 100 unités).

**Exemple**:
- Prix unitaire catalogue: 1.83€
- Prix affiché accueil: 183.00€ (pour 100 unités)

### Modifier les Produits en Vedette

Éditez `src/pages/Home.tsx` ligne 9:

```typescript
const featuredProducts = products.slice(0, 6); // ← Les 6 premiers produits
```

**Pour afficher d'autres produits**:
```typescript
const featuredProducts = products.slice(3, 9); // Produits 4 à 9
const featuredProducts = products.filter(p => p.category === 'Pods').slice(0, 6); // 6 premiers Pods
```

### Modifier le Calcul du Prix

Le prix est multiplié par 100 automatiquement. Pour changer:

```typescript
const featuredProducts = products.slice(0, 6).map(p => ({
  ...p,
  displayPrice: p.priceTTC * 100,  // ← Changez le multiplicateur
  displayQuantity: 100              // ← Changez la quantité affichée
}));
```

## Modification des Données

### Ajouter un Nouveau Produit

Éditez `src/data/products.ts`:

```typescript
export const products: Product[] = [
  // ... produits existants ...

  {
    id: 56,
    name: "Nouveau Produit",
    category: "Lessives",
    priceTTC: 2.50,
    image: "/assets/Nouveau Produit.jpg"
  }
];
```

**N'oubliez pas**:
1. ID unique (suivre la séquence)
2. Catégorie existante
3. Prix TTC en euros (avec point décimal)
4. Image avec nom exact dans `public/assets/`

### Modifier un Prix

Les prix des produits se trouvent dans le fichier `src/data/products.ts`.

**IMPORTANT**: Le prix que vous entrez dans le fichier est le **prix unitaire TTC** en euros.

Trouvez le produit et changez `priceTTC`:

```typescript
{
  id: 1,
  name: "Lenor Lessive Liquide",
  category: "Lessives",
  priceTTC: 2.00, // ← Nouveau prix unitaire en euros
  image: "/assets/Lenor Lessive Liquide.jpg"
}
```

#### Comprendre le Système de Prix

- **Produits standards** (Lessives, Pods, Gels douche, etc.):
  - Le `priceTTC` est le prix **pour 1 unité**
  - Exemple: Si `priceTTC: 1.83`, cela signifie 1.83€ par bouteille/paquet
  - Le client doit commander minimum 100 unités, donc le prix minimum sera: 1.83€ × 100 = 183€

- **Jouets/Palettes**:
  - Le `priceTTC` est le prix **pour 1 palette**
  - Exemple: Si `priceTTC: 300.00`, cela signifie 300€ par palette
  - Le client peut commander de 1 à 5 palettes

#### Exemples de Modification de Prix

**Pour changer le prix d'une lessive** de 1.83€ à 2.50€ l'unité:
```typescript
{ id: 1, name: "Lenor Lessive Liquide", category: "Lessives", priceTTC: 2.50, image: "/assets/Lenor Lessive Liquide.jpg" }
```

**Pour changer le prix d'une palette de jouets** de 300€ à 350€:
```typescript
{ id: 51, name: "Paillette de lego Classique", category: "Jouets", priceTTC: 350.00, image: "/assets/Paillette de lego Classique.jpg" }
```

#### Où Modifier Tous les Prix

Ouvrez `src/data/products.ts` et modifiez directement dans le tableau `products` (lignes 9-80). Tous les produits y sont listés avec leur prix actuel.

### Ajouter une Catégorie

1. Ajoutez dans le tableau `categories`:
```typescript
export const categories = [
  "Toutes",
  "Lessives",
  // ... autres catégories ...
  "Nouvelle Catégorie"
];
```

2. Créez des produits avec cette catégorie
3. Définissez les règles de quantité si nécessaire

### Modifier les Jouets/Palettes

Les 5 palettes de jouets actuelles:

```typescript
{ id: 51, name: "Paillette de lego Classique", category: "Jouets", priceTTC: 300.00, image: "/assets/Paillette de lego Classique.jpg" },
{ id: 52, name: "palette big lego", category: "Jouets", priceTTC: 250.00, image: "/assets/palette big lego.jpg" },
{ id: 53, name: "Palette mixte", category: "Jouets", priceTTC: 300.00, image: "/assets/Palette mixte.jpg" },
{ id: 54, name: "Palette garçons", category: "Jouets", priceTTC: 250.00, image: "/assets/Palette garçons.jpg" },
{ id: 55, name: "Palette fille", category: "Jouets", priceTTC: 250.00, image: "/assets/Palette fille.jpg" }
```

Modifiez les prix ou noms directement dans ce tableau.

### Changer le Nombre Max de Palettes

Par défaut, maximum 5 palettes. Pour changer:

Éditez `src/pages/Catalog.tsx` ligne 20:

```typescript
const getMaxQuantity = (product: Product) => {
  return product.category === 'Jouets' ? 5 : 9999; // ← Changez le 5
};
```

## Factures PDF - Modalités de Paiement

Les factures incluent automatiquement les modalités de paiement suivantes:

```
MODALITÉS DE PAIEMENT

• Un acompte de 60 % est obligatoire avant expédition.
• Le client peut également régler la totalité TTC pour accélérer le processus.
• Paiement uniquement par virement bancaire instantané.
• Confirmation obligatoire par capture d'écran WhatsApp après paiement.

Modalités de paiement :
• Virement bancaire (coordonnées ci-dessous)

⚠ Après le règlement, merci d'envoyer une capture d'écran de confirmation
par WhatsApp pour validation immédiate.

Observations :
• Livraison prévue sous 3 à 5 jours ouvrés après réception de l'acompte
```

### Modifier les Textes de la Facture

Toutes les modifications des textes de la facture se font dans `src/utils/invoice.ts`.

#### Modifier le Pourcentage de l'Acompte

Pour changer l'acompte de 60% à une autre valeur, modifiez la ligne 107:

```typescript
'• Un acompte de 60 % est obligatoire avant expédition.',
```

Exemple pour 50%:
```typescript
'• Un acompte de 50 % est obligatoire avant expédition.',
```

#### Modifier les Modalités de Paiement

Éditez les lignes 106-116:

```typescript
const paymentText = [
  '• Un acompte de 60 % est obligatoire avant expédition.',
  '• Le client peut également régler la totalité TTC pour accélérer le processus.',
  '• Paiement uniquement par virement bancaire instantané.',
  '• Confirmation obligatoire par capture d'écran WhatsApp après paiement.',
  '',
  'Modalités de paiement :',
  '• Virement bancaire (coordonnées ci-dessous)',
  '',
  '⚠ Après le règlement, merci d'envoyer une capture d'écran de confirmation',
  'par WhatsApp pour validation immédiate.'
];
```

Vous pouvez:
- Ajouter ou supprimer des lignes
- Modifier le texte existant
- Ajouter de nouvelles modalités de paiement

#### Modifier le Délai de Livraison

Ligne 130:

```typescript
doc.text('• Livraison prévue sous 3 à 5 jours ouvrés après réception de l'acompte', 15, currentY);
```

Exemple pour 7 à 10 jours:
```typescript
doc.text('• Livraison prévue sous 7 à 10 jours ouvrés après réception de l'acompte', 15, currentY);
```

#### Modifier le Titre et les Observations

**Titre de la section** (ligne 101):
```typescript
doc.text('MODALITÉS DE PAIEMENT', 15, currentY);
```

**Section Observations** (lignes 125-130):
```typescript
doc.setFontSize(9);
doc.setFont('helvetica', 'bold');
doc.text('Observations :', 15, currentY);
currentY += 5;
doc.setFont('helvetica', 'normal');
doc.text('• Livraison prévue sous 3 à 5 jours ouvrés après réception de l'acompte', 15, currentY);
```

Vous pouvez ajouter d'autres observations:
```typescript
doc.text('• Livraison prévue sous 3 à 5 jours ouvrés après réception de l'acompte', 15, currentY);
currentY += 4;
doc.text('• Les prix sont garantis pendant 30 jours', 15, currentY);
currentY += 4;
doc.text('• Marchandise vérifiée avant expédition', 15, currentY);
```

#### Modifier les Informations de l'Entreprise dans la Facture

Les informations de l'entreprise sont définies dans `src/data/products.ts` lignes 96-104:

```typescript
export const companyInfo = {
  name: "DESTOCK TOUT",
  address: "33 Avenue Georges Clemenceau 33-35, 93420 Villepinte, France",
  siren: "532 699 402",
  siret: "532 699 402 00014",
  tva: "FR35532699402",
  whatsapp: "+33787202142",
  whatsappDisplay: "+33 7 87 20 21 42"
};
```

Modifiez ces valeurs selon vos besoins. Elles apparaîtront automatiquement dans:
- L'en-tête de la facture
- Les mentions légales
- Le pied de page

#### Modifier le Pied de Page de la Facture

Le pied de page est généré automatiquement à partir des informations de l'entreprise (lignes 145-150 de `invoice.ts`):

```typescript
doc.text('Merci de votre commande !', 105, footerY + 5, { align: 'center' });
doc.text(`${companyInfo.name} - ${companyInfo.address}`, 105, footerY + 9, { align: 'center' });
doc.text(`SIREN: ${companyInfo.siren} | SIRET: ${companyInfo.siret} | TVA: ${companyInfo.tva}`, 105, footerY + 13, { align: 'center' });
```

Pour personnaliser le message de remerciement:
```typescript
doc.text('Nous vous remercions pour votre confiance !', 105, footerY + 5, { align: 'center' });
```

## Installation et Développement

### Prérequis

- Node.js 18+ installé
- npm ou yarn

### Installation

```bash
npm install
```

### Commandes Disponibles

```bash
# Lancement en mode développement
npm run dev

# Build de production
npm run build

# Aperçu du build
npm run preview

# Vérification TypeScript
npm run typecheck

# Linter ESLint
npm run lint
```

### Accès en Développement

Après `npm run dev`:
- **Local**: http://localhost:5173
- **Réseau**: http://votre-ip:5173 (pour mobile)

## Technologies Utilisées

- **React 18.3** - Framework UI
- **TypeScript 5.5** - Typage statique
- **Vite 5.4** - Build tool rapide
- **Tailwind CSS 3.4** - Framework CSS
- **Lucide React** - Icônes
- **jsPDF 3.0** - Génération PDF
- **localStorage** - Persistance panier

## Déploiement en Production

### Build

```bash
npm run build
```

Crée un dossier `dist/` avec les fichiers optimisés.

### Hébergement Recommandé

- **Netlify**: Déploiement Git automatique
- **Vercel**: Optimisé React/Vite
- **GitHub Pages**: Gratuit
- **OVH / Hostinger**: Hébergement traditionnel

### Configuration

Aucune configuration serveur requise:
- Pas de base de données
- Pas de backend
- Site statique 100% front-end

## Résolution de Problèmes

### Images ne s'affichent pas

1. Vérifiez que l'image existe dans `public/assets/`
2. Vérifiez le nom exact (sensible à la casse)
3. Vérifiez l'extension (.jpg ou .JPG)
4. Vérifiez le chemin dans `products.ts`

### Menu déroulant ne s'affiche pas

1. Vérifiez que le produit n'est pas dans la catégorie "Jouets"
2. Vérifiez que `QUANTITY_OPTIONS` est défini dans `products.ts`
3. Rechargez la page après modification

### Quantités ne se valident pas

1. La validation se fait au blur (perte de focus)
2. Les quantités < 100 sont automatiquement ajustées à 100
3. Pour les jouets, min = 1, max = 5

### Panier ne se sauvegarde pas

1. Vérifiez que localStorage est activé
2. Testez en navigation normale (pas incognito)
3. Videz le cache navigateur

## Support

**DESTOCK TOUT**
- WhatsApp: +33 7 87 20 21 42
- Adresse: 33 Avenue Georges Clemenceau 33-35, 93420 Villepinte

## Licence

Propriétaire: DESTOCK TOUT
Tous droits réservés.
