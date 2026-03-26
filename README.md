# XRP by Croix Rousse Précision

Storefront e-commerce premium en `Next.js App Router` pour une marque de stylos personnalisés haut de gamme.

Le projet livre :

- une homepage immersive avec storytelling au scroll
- une boutique complète
- un mini configurateur de stylo
- un panier persistant côté navigateur
- un checkout prepare pour Stripe
- une couche d'adaptation ERP/mock claire
- une base SEO/performance propre

## Stack

- Next.js App Router
- TypeScript strict
- Tailwind CSS
- base UI type shadcn/ui personnalisee
- Motion pour les animations UI
- GSAP ScrollTrigger pour la homepage narrative
- React Hook Form + Zod pour le checkout
- Vitest pour les tests unitaires

## Prerequis

- Node.js 20+
- npm 10+

## Installation

Depuis la racine du projet :

```bash
npm install
```

## Lancement en developpement

```bash
npm run dev
```

Ensuite ouvre :

- `http://localhost:3000`

Pages utiles :

- `http://localhost:3000/`
- `http://localhost:3000/boutique`
- `http://localhost:3000/produit/xrp-01`
- `http://localhost:3000/personnalisation`
- `http://localhost:3000/panier`
- `http://localhost:3000/checkout`

## Build production

```bash
npm run build
npm run start
```

## Verification locale

Le projet a ete valide avec :

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

## Variables d'environnement

Copie `.env.example` vers `.env.local` :

```bash
cp .env.example .env.local
```

Puis renseigne au minimum :

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
COMMERCE_DATA_SOURCE=mock
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
ERP_API_URL=
ERP_API_KEY=
```

### Mode mock / Stripe

- si les variables Stripe sont vides, le checkout fonctionne en `mode mock`
- dans ce cas, le flux redirige proprement vers `/merci`
- si les cles Stripe sont renseignees, la route `POST /api/checkout/session` cree une vraie session Stripe Checkout

### Webhook Stripe

Endpoint prevu :

- `POST /api/stripe/webhook`

Exemple local avec Stripe CLI :

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Images produit : comment les ajouter

Les visuels doivent etre places dans :

- `public/products/pen/pen-hero.png`
- `public/products/pen/pen-side.png`
- `public/products/pen/pen-detail-tip.png`
- `public/products/pen/pen-detail-body.png`
- `public/products/pen/pen-silver.png`
- `public/products/pen/pen-black.png`
- `public/products/pen/pen-gold.png`

### Regles importantes

- garde exactement ces noms de fichiers
- idealement utilise des PNG detoures sur fond transparent
- aucun changement de composant n'est necessaire si les noms sont respectes
- si une image manque, le front affiche automatiquement un fallback visuel premium

### Usage des images dans le site

- homepage hero : `pen-hero.png`
- homepage scroll technique : `pen-side.png`
- details produit : `pen-detail-tip.png`, `pen-detail-body.png`
- configurateur et pages produit : `pen-silver.png`, `pen-black.png`, `pen-gold.png`

### Qualite recommandee

- angle cohérent d'une image a l'autre
- fond transparent
- haute resolution
- cadrage propre avec assez d'espace autour du stylo
- meme perspective entre les variantes couleur

### Quand tu ajoutes les images

En dev :

- depose simplement les fichiers dans `public/products/pen/`
- rafraichis la page

En production :

- ajoute les fichiers au depot
- redeploie l'application

## Panneau admin / back-office

### Important

Il n'y a pas de panneau admin implemente dans cette version.

Le projet actuel est un **storefront premium** avec :

- front e-commerce complet
- couche API
- preparation Stripe
- preparation ERP

Mais il ne contient pas encore :

- de route `/admin`
- de login back-office
- de CRUD catalogue interne
- de dashboard commandes

### Donc, comment acceder au panneau admin ?

Aujourd'hui : **il n'existe pas encore dans le projet**.

L'administration metier est supposee vivre :

- soit dans votre ERP existant
- soit dans un futur back-office dedie a brancher sur cette base

### Ce qui existe a la place

Pour le moment, les points techniques utiles sont :

- `GET /api/erp/catalog` : exemple d'exposition catalogue
- `POST /api/erp/order` : exemple de payload commande adapte ERP
- `POST /api/checkout/session` : creation de session checkout
- `POST /api/stripe/webhook` : point d'entree webhook Stripe

Si tu veux un vrai back-office ensuite, l'entree logique sera un futur espace du type :

- `/admin`

mais il reste a le construire.

## Donnees mock

Les produits mock sont definis dans :

- `src/lib/data/products.ts`

Les contenus editoriaux dans :

- `src/lib/data/editorial.ts`

Les types partages sont dans :

- `src/lib/types/`

## Configurateur

Le configurateur gere deja :

- couleur : `silver | black | gold`
- gravure : `text | emoji | null`
- valeur de gravure
- apercu visuel avec overlay
- conservation de la configuration dans le panier
- transmission de la configuration au checkout

Schema cible d'une ligne panier / commande :

```ts
{
  productId: string
  variantColor: "silver" | "black" | "gold"
  engravingType: "text" | "emoji" | null
  engravingValue: string | null
}
```

## Panier

Le panier est stocke dans le navigateur via `localStorage`.

Cle utilisee :

- `xrp-croix-rousse-precision-cart`

Si tu veux vider le panier manuellement en dev, tu peux :

- utiliser le bouton dans `/panier`
- ou supprimer cette cle dans les DevTools du navigateur

## Architecture

### App Router

- `src/app/` : routes, metadata, sitemap, robots, images OG, API routes

### Components

- `src/components/layout/` : header, footer
- `src/components/home/` : sections homepage
- `src/components/shop/` : cards, galerie, configurateur, panier, checkout
- `src/components/ui/` : primitives UI reutilisables
- `src/components/providers/` : provider panier

### Lib

- `src/lib/api/` : clients Stripe / ERP
- `src/lib/services/` : pricing, catalog, order, checkout, adaptateur ERP
- `src/lib/schemas/` : schemas Zod
- `src/lib/types/` : Product, Cart, Order, Customer
- `src/lib/utils/` : assets, metadata, currency, cn, structured data

## Routes disponibles

- `/`
- `/boutique`
- `/produit/[slug]`
- `/personnalisation`
- `/savoir-faire`
- `/atelier`
- `/panier`
- `/checkout`
- `/merci`
- `/contact`

SEO / technique :

- `/sitemap.xml`
- `/robots.txt`
- `src/app/opengraph-image.tsx`
- `src/app/twitter-image.tsx`
- `src/app/icon.tsx`

## SEO

Le projet inclut deja :

- metadata par page
- Open Graph
- Twitter metadata
- sitemap
- robots
- JSON-LD organisation / website / product / breadcrumb

Les pages transactionnelles `panier`, `checkout`, `merci` sont configurees en `noindex`.

## ERP / backend metier

Le projet est prepare pour un backend ERP existant.

Points clefs :

- le front ne depend pas directement d'une logique ERP opaque
- la couche d'adaptation est separee
- les mocks sont facilement remplacables

Fichiers principaux :

- `src/lib/api/erp-client.ts`
- `src/lib/services/erp-adapter.ts`
- `src/lib/services/catalog-service.ts`

## Limitations actuelles

Cette base est serieuse et exploitable, mais il reste quelques suites normales pour une vraie mise en production complete :

- persistance durable des commandes
- cycle webhook Stripe -> commande payee -> envoi ERP
- vrai panneau admin si besoin
- authentification back-office
- stockage catalogue distant / CMS / ERP reel

## Troubleshooting

### Le site se lance mais les images ne s'affichent pas

Verifie :

- le dossier `public/products/pen/`
- les noms exacts des fichiers
- l'extension `.png`

### Le checkout ne part pas vers Stripe

Comportement normal si les variables Stripe sont vides :

- le projet bascule en mode mock

### Le catalogue doit venir de l'ERP

Renseigne :

- `COMMERCE_DATA_SOURCE=erp`
- `ERP_API_URL`
- `ERP_API_KEY`

Sinon le projet utilise les mocks locaux.

## Resume rapide

### Pour lancer

```bash
npm install
npm run dev
```

### Pour voir la boutique

- `http://localhost:3000/boutique`

### Pour ajouter les images

- depose les PNG dans `public/products/pen/`

### Pour l'admin

- aucun panneau admin n'est implemente pour le moment
