━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROMPT LOVABLE — SUYA GRILL LOMÉ
Feu, braise, fumée — Le grill premium de l'Afrique de l'Ouest · Lomé, Togo
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## — VISION GLOBALE —

Le visiteur ouvre l'écran et sent immédiatement la chaleur. Pas une chaleur agressive — une chaleur de braise, celle qui rougeoie dans l'obscurité et fait saliver. L'interface est sombre comme le charbon, traversée d'accents rouge piment et orange braise qui donnent l'impression que les flammes lèchent les bords de l'écran. Chaque image de viande grillée, chaque titre en Anton compact, chaque bouton rouge vif parle une seule langue : l'envie immédiate, viscérale, irrésistible. À Lomé, le soir tombe vite et la lumière devient dorée ; Suya Grill Lomé a capturé cette lumière de fin de journée et l'a transformée en identité numérique. Le client commande depuis son téléphone, le restaurateur gère depuis son dashboard, et la brigade en cuisine voit les tickets arriver en temps réel sur son écran Kanban. Tout tourne — sans backend, sans Supabase, avec la puissance du localStorage et de l'architecture React. Un seul projet. Quatre volets. Un restaurant.

---

## — DONNÉES DU PROJET (À CONFIRMER AVANT DÉPLOIEMENT) —

```
DONNÉES VÉRIFIÉES / À CONFIRMER :
- Nom exact          : Suya Grill Lomé ✓
- Adresse            : [À CONFIRMER — ex : Quartier Adidogomé, Lomé, Togo]
- WhatsApp           : [À CONFIRMER — format +228XXXXXXXX]
- Horaires           : [À CONFIRMER — ex : Mar–Sam 18h–23h]
- TikTok             : @suya.grill.lome ✓
- Facebook           : Suya Grill Lomé (page Facebook trouvée) ✓
- Instagram          : [À CONFIRMER — compte actif, restaurant récemment ouvert]
- Devise             : FCFA (XOF)
- Mot de passe admin : suya2025 ⚠️ À CHANGER AVANT MISE EN LIGNE
- Mot de passe cuisine : cuisine2025 ⚠️ À CHANGER AVANT MISE EN LIGNE
```

---

## — ARCHITECTURE GLOBALE — UN SEUL PROJET REACT, UNE SEULE CODEBASE —

```
PAGES DE L'APPLICATION

━ PUBLIC (navigation principale) ━
  /           → Home      : hero sombre braise, spécialités, ambiance
  /about      → À propos  : histoire du grill, philosophie, équipe
  /contact    → Contact   : adresse, horaires, WhatsApp, réseaux
  /menu       → Menu      : catalogue complet, panier, commande WhatsApp

━ ACCÈS RESTREINT — URL directe uniquement, AUCUN lien dans la nav ━
  /admin      → Dashboard admin   : protégé par mot de passe hardcodé
  /menu/scan  → Menu sur place    : identique /menu + modal table bloquant + suivi commande
  /cuisine    → Interface brigade : Kanban temps réel, protégé par mot de passe

NAVIGATION PUBLIQUE :
  Mobile  : bottom navigation bar fixe, 4 onglets, fond #111111, texte crème
             Home (Home) | Menu (UtensilsCrossed) | À propos (Info) | Contact (MapPin)
  Desktop : top navbar horizontale 72px, fond #111111 blur, logo gauche, liens droite
  → NE JAMAIS créer de lien vers /admin, /menu/scan, /cuisine dans la navigation
  → Ces trois pages sont accessibles uniquement en saisissant l'URL directement
```

---

## — DIRECTION ESTHÉTIQUE —

**Nom de la direction** : "Éditorial grill nocturne — Afrique de l'Ouest, fumée premium"

**Ce que le site N'EST PAS :**
1. Pas un site fast-food générique avec fond blanc et rouge vif criard
2. Pas une vitrine africaine clichée avec masques ou wax en arrière-plan décoratif
3. Pas un template restaurant clé-en-main avec hero stock photo souriant

**Ce que le site EST :**
- Un magazine gastronomique nocturne — Kinfolk Magazine meets Lagos Night Market
- La rencontre entre l'élégance éditorialede Kinfolk et l'énergie brute du grill de rue ouest-africain
- Charbon, braise, rouge piment : une marque qui assume son identité sans sur-expliquer

**Comportement de la grille** : asymétrique — sections alternées, collages éditoriaux, titres débordants
**Caractère général** : fond très sombre dominant (80%), accents chaleureux concentrés sur les CTA et prix, texture de fumée légère en overlay SVG

---

## — PALETTE —

| Rôle | Description évocatrice | HEX | Règle d'usage stricte |
|------|------------------------|-----|-----------------------|
| Fond principal | Noir charbon — l'obscurité du grill éteint | `#111111` | 50% de toute l'interface — fonds, navbar, footer |
| Accent principal | Rouge piment — la braise à son pic | `#B22222` | Uniquement sur CTA primaires, titres hero, badges promo. Max 15% |
| Accent chaud | Orange braise — la flamme visible | `#E36B1F` | Prix, icônes actives, hover states, statuts cuisine "en préparation" |
| Matière | Brun grillé — bois et fumée | `#6B3F2A` | Fonds de cartes secondaires, séparateurs, backgrounds /about |
| Lisibilité | Crème fumée — lumière douce | `#F4E7D3` | Textes sur fond sombre, fond du dashboard admin, cartes menu claires |

**Règle absolue** : rouge et orange ne coexistent jamais sur le même composant — l'un ou l'autre, jamais les deux.

---

## — TYPOGRAPHIE —

**Deux fonts Google Fonts uniquement.**

### Font 1 — Anton
**Justification** : Puissant, compact, incisif. Le mot "SUYA" en Anton 96px prend toute la place qu'il mérite.
- Hero principal : 88px desktop / 52px mobile, weight 400 (Anton est naturellement bold), tracking -0.02em, MAJUSCULES
- Sous-titres de section : 40px desktop / 28px mobile, tracking -0.01em, MAJUSCULES
- Labels catégories menu : 13px, tracking 0.15em, MAJUSCULES

### Font 2 — Inter
**Justification** : Lisibilité maximale sur fond sombre, neutralité professionnelle qui laisse Anton briller.
- Descriptions plats : 14px, line-height 1.7, letter-spacing 0, weight 400, couleur `#F4E7D3` opacity 0.8
- Prix : 18px, weight 700, couleur `#E36B1F`
- Boutons : 13px, weight 600, tracking 0.08em, MAJUSCULES
- Texte courant /about, /contact : 16px, line-height 1.8, weight 400

---

## — ICÔNES — LUCIDE-REACT UNIQUEMENT —

**RÈGLE ABSOLUE : ZÉRO EMOJI dans toute l'interface. Partout. Jamais. Aucun.**

```
Stroke width global : 1.5 (élégant, premium)

Mapping obligatoire :
- Nav Home        : Home                 - Nav Menu    : UtensilsCrossed
- Nav À propos    : Info                 - Nav Contact : MapPin
- CartFab         : ShoppingCart         - Ajouter     : Plus
- Enlever         : Minus                - Supprimer   : Trash2
- WhatsApp CTA    : MessageCircle (couleur #25D366)
- Table (modal)   : Hash
- Adresse         : MapPin              - Horaires    : Clock
- Admin logout    : LogOut              - Admin save  : Save
- Admin edit      : Pencil              - Admin delete: Trash2
- Admin export    : Copy
- Cuisine logout  : LogOut             - Archive     : Archive
- Nouveau ticket  : Bell               - Urgent      : AlertCircle
- Feu / grill     : Flame              - Chef        : ChefHat
- Statut pending  : Clock              - Statut ready: BellRing
- Statut served   : CheckCircle        - Statut prep : Flame
```

---

## — ÉCRAN DE CHARGEMENT —

Durée totale : 1.8s max. Fond `#111111`.
1. Logo "SUYA" (Anton, 64px, blanc) apparaît par opacity 0→1, 400ms ease-out
2. Ligne "GRILL LOMÉ" (Inter 13px, tracking 0.3em, crème) glisse de Y+12px→0, 350ms, delay 200ms
3. Barre de chargement fine (1px, rouge `#B22222`) progresse de 0% à 100% en 800ms linear, delay 300ms
4. L'ensemble disparaît en opacity 1→0, 250ms ease-in
**Pas de spinner, pas d'animation générique, pas de bounce.**

---

## — NAVIGATION —

### Desktop (top navbar 72px fixe)
- Fond `#111111` avec backdrop-filter blur(12px) et border-bottom 1px `#B22222` opacity 0.3
- Logo gauche : "SUYA GRILL" (Anton 22px, crème) + "LOMÉ" (Inter 10px, tracking 0.3em, orange `#E36B1F`)
- Liens droite : Inter 12px, tracking 0.12em, MAJUSCULES, crème opacity 0.7
- Hover : opacity 1, border-bottom 1px `#B22222`, transition 200ms ease
- CTA navbar : bouton "Commander" (fond `#B22222`, Inter 12px, padding 10px 24px, radius 2px)

### Mobile (bottom navigation bar fixe, 64px)
- Fond `#111111`, border-top 1px `#B22222` opacity 0.3
- 4 onglets : icône lucide-react 22px + label Inter 10px, tracking 0.1em
- Actif : icône + texte couleur `#E36B1F`, transition 150ms ease
- Inactif : crème opacity 0.4
- **CartFab flottant** : 56x56px rond, fond `#B22222`, ShoppingCart 24px blanc, fixe bottom-right (au-dessus de la bottom nav + 16px), visible uniquement si panier non vide

---

## — VOLET 1 : SITE VITRINE + COMMANDE —

### Page Home (`/`)

**Hero 100vh**
- Fond : overlay gradient `linear-gradient(160deg, #111111 0%, #6B3F2A55 50%, #B2222233 100%)` sur image Unsplash `dark grilled meat close-up smoke charcoal west africa`
- Traitement image CSS : `saturate(1.3) contrast(1.1)` — viande plus intense, lumière plus chaude
- Contenu centré-gauche (padding-left 8vw sur desktop) :
  - Surtitre : "RESTAURANT GRILL · LOMÉ TOGO" — Inter 11px, tracking 0.4em, orange `#E36B1F`
  - Titre : "SUYA GRILL" (Anton 88px/52px, blanc) sur 2 lignes
  - Sous-titre : "La braise. L'épice. Le partage." — Inter 18px, crème, italic, opacity 0.9
  - CTA principal : bouton "Voir le menu" — fond `#B22222`, Anton 14px, tracking 0.1em, padding 16px 40px, radius 2px
  - CTA secondaire : "Commander sur WhatsApp" — texte crème, MessageCircle 16px vert, underline au hover
- Scroll indicator : chevron animé en bas (ChevronDown, bounce doux 2s infinite, opacity 0.5)

**Élément signature unique — compteur de grillades**
Section séparée, fond `#6B3F2A`, 3 stats horizontales :
- "500+" grillades par soir — Flame 32px `#E36B1F` + Anton 56px blanc + Inter 14px crème
- "12" épices dans notre suya — mêmes specs
- "100%" viande fraîche — mêmes specs
Entrée : chiffres comptent de 0 à valeur finale en 1.5s, triggered au scroll (IntersectionObserver), easing ease-out

**Section 3 points forts**
- Fond `#111111`, 3 cartes horizontales (ou verticales mobile)
- Icône lucide-react 28px `#E36B1F` + titre Anton 20px crème + description Inter 14px crème opacity 0.7
- Contenu : "Suya Signature" (UtensilsCrossed) · "Braises authentiques" (Flame) · "Commande WhatsApp" (MessageCircle)

**Section ambiance — collage 3 photos**
- Grille asymétrique : 1 grande image (2/3) + 2 petites empilées (1/3)
- Images Unsplash : `grilled suya skewers close-up peanut spice` / `charcoal fire grill restaurant night` / `west african chef cooking grill open kitchen`
- Traitement CSS uniforme : `saturate(1.2) brightness(0.85)`, border-radius 0 (bords droits, premium)
- Overlay gradient orange `#E36B1F11` sur hover, transition 400ms ease

**Footer partiel Home**
Citation du grill : "Certains cuisinent. Nous brûlons." — Anton 32px, centré, fond `#B22222`, crème
CTA répété en bas : bouton "Commander maintenant" centré

---

### Page À Propos (`/about`)

**Layout éditorial**
- Hero demi-écran : image `grill master chef west africa fire kitchen` — 60vh, fond `#111111`
- Titre chevauchant l'image : "NOTRE HISTOIRE" Anton 64px, crème, bottom -32px position relative
- Section texte fond `#6B3F2A` : histoire de Suya Grill Lomé, philosophie du feu et des épices, engagement qualité viande fraîche. Inter 17px, line-height 1.85, crème

**Élément signature — Citation typographique mise en avant**
- Fond `#111111`, ligne `#B22222` épaisseur 3px à gauche (bordure)
- "Le suya n'est pas un plat. C'est une invitation." — Anton 36px crème, padding-left 32px
- Sous-attribution : "— L'équipe Suya Grill Lomé" — Inter 13px, orange, italic

**Section équipe / philosophie**
- 3 piliers : Feu (Flame) · Épice (Sparkles ou AlertCircle) · Partage (Users)
- Fond `#111111`, bordure top 1px `#B22222` opacity 0.3

---

### Page Contact (`/contact`)

- Fond `#111111`, layout 2 colonnes desktop (infos gauche, carte droite), 1 colonne mobile
- Bouton WhatsApp CTA : pleine largeur mobile, fond `#25D366`, MessageCircle 20px blanc, Anton 16px "COMMANDER SUR WHATSAPP"
- Adresse : MapPin 18px `#E36B1F` + Inter 16px crème [À CONFIRMER]
- Horaires : Clock 18px `#E36B1F` + Inter 16px crème [À CONFIRMER] + indicateur OUVERT/FERMÉ temps réel (badge vert/rouge calculé par rapport à l'heure actuelle)
- Réseaux sociaux : icônes lucide-react 20px, hover couleur `#B22222`, transition 200ms
  - TikTok : ExternalLink (lucide) ou icône custom SVG — lien vers @suya.grill.lome
  - Facebook : ExternalLink — lien vers la page Facebook Suya Grill Lomé
  - Instagram : [À CONFIRMER]

---

### Page Menu (`/menu`) — Composant partagé `MenuPage(scanMode: boolean)`

> `scanMode={false}` pour `/menu` — `scanMode={true}` pour `/menu/scan`

**CategoryNav (sticky, top sous la navbar)**
- Fond `#111111` + border-bottom 1px `#B22222` opacity 0.2
- Scroll horizontal, pills : fond `#1A1208` border 1px `#B22222` opacity 0.3, radius 20px
- Pill active : fond `#B22222`, texte crème — transition 200ms ease
- Clic → `scrollIntoView({ behavior: 'smooth', block: 'start' })`
- Catégories proposées (DEFAULT_DATA) :
  - Suya Signature · Brochettes · Viandes grillées · Poulet · Poisson · Accompagnements · Sauces · Boissons · Desserts

**MenuItemCard**
- Fond `#1A1208`, radius 12px, border 1px `#6B3F2A` opacity 0.4
- Image 4:3, radius 8px en haut, traitement CSS `saturate(1.2) contrast(1.05)`
- Nom : Inter 16px, weight 600, crème
- Description : Inter 13px, line-height 1.6, crème opacity 0.65, max 2 lignes (overflow ellipsis)
- Prix : Inter 18px, weight 700, `#E36B1F`
- Bouton "+" : 32x32px rond, fond `#B22222`, Plus 16px blanc, radius 50%
  - Animation ajout : scale 1 → 1.25 → 1, 300ms spring (cubic-bezier(0.34, 1.56, 0.64, 1))
  - Si dans panier : row [Minus 28px | count Inter 14px bold | Plus 28px], fond `#6B3F2A`, radius 20px
- Plat indisponible : overlay `#11111180`, Inter 12px "Indisponible" centré, bouton "+" désactivé
- Données lues depuis `getRestaurantData().items` filtrées sur `available: true`

**CartFab (flottant, toujours visible si panier non vide)**
- 56x56px, fond `#B22222`, ShoppingCart 24px blanc, radius 50%
- Badge count : 20x20px, fond `#E36B1F`, Inter 11px bold blanc, position top-right
  - Animation badge : scale 1 → 1.4 → 1, 250ms spring au changement de chiffre
- Fixed bottom-right : bottom = hauteur bottom nav + 72px, right 20px
- Box-shadow : `0 4px 24px #B2222255`

**CartDrawer**
- Mobile : bottom sheet, translateY 100% → 0, 380ms cubic-bezier(0.32, 0.72, 0, 1), overlay fond `#11111188`
- Desktop : drawer droit 400px, translateX 100% → 0, même timing
- Fond `#1A1208`, border-top 2px `#B22222`
- Liste articles : Minus / compte / Plus (lucide-react 18px) + Trash2 à droite
- Note optionnelle : textarea Inter 14px, fond `#111111`, border 1px `#6B3F2A`, radius 8px, placeholder "Note pour la cuisine (facultatif)"
- Sous-total : Inter 18px weight 700, `#E36B1F`, aligné droite
- **Bouton WhatsApp CTA** : pleine largeur, fond `#25D366`, MessageCircle 20px, Anton 14px "ENVOYER MA COMMANDE"
- État panier vide : ShoppingCart 48px crème opacity 0.25 + "Votre panier est vide" Inter 16px opacity 0.5 — jamais d'emoji
- Panier persisté : `localStorage["cart"]`

**Message WhatsApp — mode classique (/menu)**
```javascript
const message = `Commande Suya Grill Lomé :\n${items.map(i => `${i.qty}× ${i.name} — ${i.qty * i.price} FCFA`).join('\n')}\n\nTotal : ${total} FCFA`
window.open(`https://wa.me/[NUMÉRO_À_CONFIRMER]?text=${encodeURIComponent(message)}`, '_blank')
```

---

## — ARCHITECTURE DONNÉES PARTAGÉE —

```javascript
// Constante hardcodée — ⚠️ À CHANGER AVANT DÉPLOIEMENT
const ADMIN_PASSWORD = "suya2025"

const DEFAULT_DATA = {
  restaurant: {
    name: "Suya Grill Lomé",
    tagline: "La braise. L'épice. Le partage.",
    whatsapp: "+22890000000", // [À CONFIRMER]
    address: "Lomé, Togo [À CONFIRMER]",
    hours: "Mardi–Samedi 18h–23h [À CONFIRMER]",
    instagram: "@suya.grill.lome [À CONFIRMER]",
    facebook: "Suya Grill Lomé",
    tiktok: "@suya.grill.lome"
  },
  categories: [
    { id: "cat_1", name: "Suya Signature", order: 0 },
    { id: "cat_2", name: "Brochettes", order: 1 },
    { id: "cat_3", name: "Viandes grillées", order: 2 },
    { id: "cat_4", name: "Poulet", order: 3 },
    { id: "cat_5", name: "Poisson", order: 4 },
    { id: "cat_6", name: "Accompagnements", order: 5 },
    { id: "cat_7", name: "Sauces", order: 6 },
    { id: "cat_8", name: "Boissons", order: 7 },
    { id: "cat_9", name: "Desserts", order: 8 }
  ],
  items: [
    { id: "item_1", categoryId: "cat_1", name: "Suya Signature Bœuf", description: "Brochettes de bœuf marinées dans notre mélange d'épices maison, grillées sur braise vive.", price: 3500, imageUrl: "", available: true, order: 0 },
    { id: "item_2", categoryId: "cat_1", name: "Suya Piment Fort", description: "Pour les amateurs d'épices intenses. Bœuf, yaji, piment Lomé, oignon grillé.", price: 4000, imageUrl: "", available: true, order: 1 },
    { id: "item_3", categoryId: "cat_4", name: "Poulet Grillé Entier", description: "Demi-poulet mariné 24h, grillé à la braise, servi avec sauce piment maison.", price: 6500, imageUrl: "", available: true, order: 0 },
    { id: "item_4", categoryId: "cat_5", name: "Thiof Grillé", description: "Poisson tilapia entier mariné aux herbes locales, grillé à la flamme.", price: 5500, imageUrl: "", available: true, order: 0 },
    { id: "item_5", categoryId: "cat_6", name: "Plantains Braisés", description: "Plantains mûrs grillés à la braise, dorés et caramélisés.", price: 1500, imageUrl: "", available: true, order: 0 },
    { id: "item_6", categoryId: "cat_8", name: "Jus Gingembre-Citron", description: "Pressé maison, gingembre frais, citron vert, sucre de canne.", price: 1200, imageUrl: "", available: true, order: 0 }
  ]
}

function getRestaurantData() {
  try {
    const stored = localStorage.getItem("restaurantData")
    return stored ? JSON.parse(stored) : DEFAULT_DATA
  } catch { return DEFAULT_DATA }
}

function saveRestaurantData(data) {
  localStorage.setItem("restaurantData", JSON.stringify(data))
}
```

---

## — VOLET 2 : DASHBOARD ADMIN (`/admin`) —

### Protection mot de passe
- Guard : si `localStorage["adminAuth"] !== "true"` → écran login
- Écran login : fond `#F8F9FA`, carte blanche centrée, Anton 28px "SUYA GRILL — ADMIN", input password Inter 16px, bouton fond `#B22222` Inter 14px "ACCÉDER"
- Login réussi : `localStorage.setItem("adminAuth", "true")` → dashboard
- Erreur : shake animation (keyframes translateX -8px → 8px → 0, 400ms), message "Mot de passe incorrect" rouge `#B22222`

### Design dashboard
- Fond général `#F8F9FA` (clair, distinct du site public)
- Header : fond blanc, border-bottom 1px `#E5E7EB`, "SUYA GRILL — ADMINISTRATION" Anton 20px `#111111`, bouton LogOut droite `#6B7280`
- Tabs navigation : 4 onglets, Inter 14px, tab active border-bottom 2px `#B22222`
- Mobile-first : le restaurateur gère depuis son téléphone — layout 1 colonne

### 4 Sections du dashboard

**1. MENU (défaut)**
- Plats groupés par catégorie, fond `#FFFFFF`, radius 8px, border 1px `#E5E7EB`
- Toggle disponible/indisponible (switch CSS, accent `#B22222`)
- "Ajouter un plat" : bouton fond `#111111`, Plus 16px blanc
- Formulaire plat : nom, description, prix (FCFA), catégorie (select), imageUrl (input URL Unsplash)
- Boutons Pencil (éditer) et Trash2 (supprimer avec confirmation) par ligne

**2. CATÉGORIES**
- Liste catégories + badge nombre de plats, Inter 14px
- Ajouter / renommer / supprimer (Trash2 avec confirm)
- Flèches haut/bas pour réordonner (ChevronUp / ChevronDown lucide-react)

**3. PARAMÈTRES**
- Champs : nom restaurant, tagline, WhatsApp, adresse, horaires, Instagram, Facebook, TikTok
- Bouton "Sauvegarder" (Save lucide-react, fond `#B22222`)

**4. EXPORT / CONFIG**
- Bouton "Copier la configuration JSON" (Copy lucide-react)
- Note : "Partagez ce JSON avec votre développeur pour mettre à jour les données par défaut du site"
- Bouton "Réinitialiser aux données par défaut" (fond `#EF4444`, confirmation obligatoire)
- Note limitation : "Les modifications effectuées ici ne sont visibles que sur cet appareil et ce navigateur."

**Header dashboard :** bouton "Déconnexion" (LogOut lucide-react, Inter 13px, `#6B7280`)

---

## — VOLET 3 : MENU SUR PLACE (`/menu/scan`) —

```
COMPOSANT PARTAGÉ :
  → /menu       : <MenuPage scanMode={false} />
  → /menu/scan  : <MenuPage scanMode={true}  />
```

### TableModal (bloquant, non-dismissable)
- Fond overlay `#111111EE`
- Carte centrale `#1A1208`, radius 16px, padding 40px, max-width 360px
- Icône Hash 40px `#E36B1F` centré
- Titre Anton 28px "VOTRE TABLE ?" crème
- Sous-titre Inter 15px "Entrez le numéro de votre table" crème opacity 0.7
- Input centré, 52px height, Inter 20px, fond `#111111`, border 2px `#B22222`, radius 8px, placeholder "ex : 12", text-align center
- Bouton "Confirmer" : plein-écran (100% width), fond `#B22222`, Anton 14px crème
- RÈGLES STRICTES :
  - Pas de croix de fermeture
  - Overlay non-cliquable
  - Touche Escape ne ferme pas
  - Saisie TOUJOURS manuelle — NE PAS lire `?table=` dans l'URL
- Stockage : `localStorage.setItem("tableNumber", value)` → déverrouille le menu
- Animation d'entrée : opacity 0→1 + scale 0.95→1, 300ms ease-out

### Enregistrement commande (handleScanOrder)
```javascript
function handleScanOrder(cartItems, note) {
  const order = {
    id: "order_" + Date.now(),
    tableNumber: localStorage.getItem("tableNumber") || "?",
    items: cartItems.map(i => ({
      name: i.name, qty: i.qty,
      unitPrice: i.price, price: i.price * i.qty
    })),
    note: note || "",
    total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    status: "pending",
    timestamp: Date.now(),
    statusUpdatedAt: Date.now()
  }
  const orders = getOrders()
  orders.push(order)
  saveOrders(orders)
  localStorage.setItem("legrm_last_order_id", order.id)
  // → continuer avec l'envoi WhatsApp
}
```

**Message WhatsApp mode scan :**
```javascript
const tableNumber = localStorage.getItem("tableNumber") || "?"
const message = `Commande Suya Grill — Table ${tableNumber} :\n${items}\n\nTotal : ${total} FCFA`
window.open(`https://wa.me/[NUMÉRO]?text=${encodeURIComponent(message)}`, '_blank')
```

### Bloc suivi commande (affiché sous CategoryNav si commande active)

Visible uniquement si `localStorage.getItem("legrm_last_order_id")` existe.

**Polling toutes les 3 secondes :**
```javascript
useEffect(() => {
  const orderId = localStorage.getItem("legrm_last_order_id")
  if (!orderId) return
  const poll = () => {
    const order = getOrders().find(o => o.id === orderId)
    if (order) setCurrentOrderStatus(order.status)
  }
  poll()
  const interval = setInterval(poll, 3000)
  window.addEventListener("storage", poll)
  return () => { clearInterval(interval); window.removeEventListener("storage", poll) }
}, [])
```

**Rendu du bloc statut :**
| Status | Icône lucide | Texte | Fond / couleur |
|--------|-------------|-------|----------------|
| pending | Clock | "En attente de la cuisine..." | `#1A1208`, texte crème opacity 0.6 |
| preparing | Flame | "En préparation — ça grille !" | `#6B3F2A`, texte `#E36B1F` |
| ready | BellRing | "Votre commande est prête !" | fond `#25D36622`, texte `#25D366`, pulse glow |
| served | CheckCircle | "Servie · Bon appétit !" | `#25D36622`, texte `#25D366` |

Animation `ready` : `box-shadow: 0 0 0 8px #25D36630`, pulse 1.5s ease-in-out infinite.
Bouton "Nouvelle commande" (status served uniquement) → `localStorage.removeItem("legrm_last_order_id")`.

---

## — VOLET 4 : INTERFACE BRIGADE (`/cuisine`) —

**Accès URL directe uniquement. Aucun lien dans la navigation publique ni dans /admin.**

### Protection mot de passe cuisine
```javascript
const CUISINE_PASSWORD = "cuisine2025" // ⚠️ À CHANGER AVANT MISE EN LIGNE
// Guard : si localStorage["cuisineAuth"] !== "true" → écran login
// Login : localStorage.setItem("cuisineAuth", "true")
// Logout : localStorage.removeItem("cuisineAuth")
```
Écran login : fond `#111111`, carte `#1A1208` centrée, Anton 24px "SUYA GRILL — CUISINE", input password, bouton fond `#B22222`

### Architecture données commandes
```javascript
const ORDER = {
  id: "order_" + Date.now(),
  tableNumber: "5",
  items: [{ name: "Suya Bœuf Signature", qty: 2, unitPrice: 3500, price: 7000 }],
  note: "Sans oignons",
  total: 7000,
  status: "pending", // pending → preparing → ready → served
  timestamp: Date.now(),
  statusUpdatedAt: Date.now()
}

// Clé de stockage
function getOrders() {
  try { return JSON.parse(localStorage.getItem("legrm_orders") || "[]") }
  catch { return [] }
}
function saveOrders(orders) {
  localStorage.setItem("legrm_orders", JSON.stringify(orders))
}
function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders()
  const idx = orders.findIndex(o => o.id === orderId)
  if (idx !== -1) {
    orders[idx].status = newStatus
    orders[idx].statusUpdatedAt = Date.now()
    saveOrders(orders)
  }
}
```

### Topbar cuisine (56px, fixe)
- Fond `#1A1208`, border-bottom 1px `#B22222` opacity 0.4
- Gauche : "CUISINE" Anton 18px crème
- Centre : heure temps réel HH:MM Inter 20px mono `#E36B1F`, mise à jour chaque seconde
- Droite : badge commandes actives (pending + preparing) + bouton Archive (Archive 20px) + LogOut 20px

### Notification sonore (Web Audio API)
```javascript
function playOrderBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    osc.type = "sine"
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4)
  } catch {}
}
// Double bip à l'arrivée d'une nouvelle commande :
// playOrderBeep(); setTimeout(playOrderBeep, 250)
```

**Détection nouvelles commandes :**
```javascript
let knownIds = getOrders().map(o => o.id)
const checkNewOrders = () => {
  const current = getOrders()
  const newOnes = current.filter(o => !knownIds.includes(o.id))
  if (newOnes.length > 0) {
    playOrderBeep(); setTimeout(playOrderBeep, 250)
    newOnes.forEach(o => showToast(`Table ${o.tableNumber} · ${o.items.length} article(s)`))
    knownIds = current.map(o => o.id)
  }
}
// Polling 3s + event storage
setInterval(checkNewOrders, 3000)
window.addEventListener("storage", checkNewOrders)
```

### Layout Kanban — 4 colonnes
```
| EN ATTENTE | EN PRÉPARATION | PRÊT | SERVI |
```
Desktop : 4 colonnes égales, séparateur 1px `#B22222` opacity 0.15, fond global `#111111`
Tablet portrait : 2 colonnes visibles + scroll horizontal
Mobile : 1 colonne active, onglets pour basculer

**Header de colonne :**
| Colonne | Icône lucide | HEX header |
|---------|-------------|------------|
| EN ATTENTE | Clock | `#C9A84C` |
| EN PRÉPARATION | Flame | `#E36B1F` |
| PRÊT | BellRing | `#25D366` |
| SERVI | CheckCircle | `#444444` |

Badge count de cards par colonne. Colonne SERVI : max 10 dernières entrées.

### OrderCard (ticket cuisine)
```
Fond : #1A1208
Bordure gauche : 3px solid [couleur statut]
Radius : 8px
Padding : 16px
Margin-bottom : 8px
```

**Contenu de la card :**
- En-tête : "Table 5" Anton 28px crème + heure relative "il y a 3 min" Inter 12px opacity 0.5
- Indicateur d'ancienneté :
  - < 10 min → neutre (crème opacity 0.3)
  - 10–20 min → `#E36B1F` + AlertCircle 14px — attention
  - > 20 min → `#B22222` + AlertCircle 14px — urgence
- Liste articles : "2× Suya Bœuf Signature" — Inter 14px crème, sans les prix
- Note cuisine (si non vide) : fond `#111111`, border-left 2px `#E36B1F`, AlertCircle 14px orange, Inter 14px italic crème opacity 0.8
- **Bouton d'action unique** (pleine largeur, 44px) :

| Status | Label | Couleur bouton |
|--------|-------|----------------|
| pending | "Prendre en charge" | `#B22222` |
| preparing | "Commande prête" | `#25D366` |
| ready | "Marquer servie" | `#333333` border 1px `#666` |
| served | (aucun bouton) | card opacity 0.5 |

**Animation nouvelle card :** entrée scale 0.95→1 + opacity 0→1, 350ms spring. Flash fond `#B2222222` → transparent, 800ms ease-out.

### Toast notifications
```
Position : top-right, max 3 en stack, z-index 9999
Auto-dismiss : 5 secondes
Fond : #1A1208, border-left 3px #E36B1F
Contenu : Bell 16px orange + "Nouvelle commande · Table N · X article(s)" Inter 14px crème
Entrée : translateX(120%) → 0, 300ms ease-out
Sortie : translateX(120%), 250ms ease-in
```

### Archivage
```javascript
function archiveServed() {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000
  saveOrders(getOrders().filter(
    o => !(o.status === "served" && o.statusUpdatedAt < cutoff)
  ))
}
```

---

## — CLÉS LOCALSTORAGE COMPLÈTES —

| Clé | Écrit par | Lu par | Contenu |
|-----|-----------|--------|---------|
| `restaurantData` | /admin | /menu, /menu/scan, /admin | Config complète (menu, catégories, infos) |
| `adminAuth` | /admin | /admin | "true" si admin connecté |
| `cuisineAuth` | /cuisine | /cuisine | "true" si brigade connectée |
| `cart` | /menu, /menu/scan | /menu, /menu/scan | Panier en cours |
| `tableNumber` | /menu/scan | /menu/scan, /cuisine | Numéro de table saisi |
| `legrm_orders` | /menu/scan | /cuisine, /menu/scan | Tableau JSON des commandes |
| `legrm_last_order_id` | /menu/scan | /menu/scan | ID dernière commande (suivi client) |

---

## — ANIMATIONS SYSTÈME —

Chaque animation a sa durée ms et son easing nommé — aucune approximation.

| Élément | Animation | Durée | Easing |
|---------|-----------|-------|--------|
| Scroll reveals sections | translateY 24px→0 + opacity 0→1 | 500ms | ease-out, stagger 100ms |
| Transitions pages | opacity 0→1 | 300ms | ease-in-out |
| Bottom sheet CartDrawer | translateY 100%→0 + overlay fade | 380ms | cubic-bezier(0.32, 0.72, 0, 1) |
| Badge panier count | scale 1→1.4→1 | 250ms | spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| TableModal | opacity 0→1 + scale 0.95→1 | 300ms | ease-out |
| Bouton "+" ajout panier | scale 1→1.25→1 | 300ms | spring cubic-bezier(0.34, 1.56, 0.64, 1) |
| OrderCard nouvelle | scale 0.95→1 + opacity 0→1 | 350ms | spring |
| Toast entrée | translateX 120%→0 | 300ms | ease-out |
| Toast sortie | translateX 0→120% | 250ms | ease-in |
| Pill catégorie active | background-color transition | 200ms | ease |
| Hover cartes menu | translateY 0→-3px + shadow | 200ms | ease |
| Statut ready pulse | box-shadow 0→8px→0 | 1500ms | ease-in-out infinite |
| Compteur stats Home | count 0→valeur | 1500ms | ease-out (IntersectionObserver) |
| Interdit | bounce excessif, elasticité générique, spin loaders | — | — |

---

## — IMAGES (QUERIES UNSPLASH PRÉCISES) —

Traitement CSS uniforme pour toutes les images du site public : `saturate(1.25) contrast(1.08) brightness(0.88)`
Clips : rectangles droits, bords nets — pas de border-radius sur les images hero

| Section | Query Unsplash | Overlay |
|---------|---------------|---------|
| Hero / | `dark grilled suya beef skewers smoke charcoal close up` | gradient 160deg `#111111` → transparent |
| Ambiance 1 | `charcoal grill fire flames dark restaurant night` | orange `#E36B1F` 10% hover |
| Ambiance 2 | `west african chef cooking open kitchen fire` | aucun |
| Ambiance 3 | `grilled chicken peanut spice close-up west africa` | aucun |
| /about hero | `grill master chef fire africa restaurant` | gradient bottom `#111111` 60% |
| Menu cards | `suya beef skewers grill smoke` / `grilled fish tilapia africa` / `plantain grille braise` | aucun |

---

## — FOOTER —

Fond `#0A0A0A` (plus sombre que le reste). Border-top 1px `#B22222` opacity 0.3.
3 colonnes desktop / 1 colonne mobile (stack vertical) :

- **Col 1 — Identité** : Logo "SUYA GRILL" Anton 24px crème + "LOMÉ · TOGO" Inter 11px tracking 0.3em orange. Tagline Inter 13px crème opacity 0.5.
- **Col 2 — Navigation** : liens Anton 13px crème opacity 0.6, hover `#E36B1F`, transition 200ms
- **Col 3 — Réseaux** : icônes lucide-react 20px crème opacity 0.6, hover `#B22222`, transition 200ms. WhatsApp (MessageCircle `#25D366`).

Ligne légale : Inter 11px crème opacity 0.3, centré, border-top 1px `#333333`.
Texte : "© 2025 Suya Grill Lomé · Tous droits réservés"
Animation footer : translateY 20px→0 + opacity 0→1, 500ms ease-out, triggered à 80% de la page.
**Aucun emoji.**

---

## — ARCHITECTURE FINALE DES PAGES —

```
━ PUBLIC ━
  /           → Home        : Hero braise, compteur, ambiance, CTA
  /about      → À propos    : Histoire, philosophie, citation signature
  /contact    → Contact     : Adresse, horaires live, WhatsApp CTA
  /menu       → Menu        : <MenuPage scanMode={false} />

━ ACCÈS RESTREINT (URL directe uniquement — AUCUN LIEN dans la nav) ━
  /admin      → Dashboard admin  : mot de passe "suya2025"
  /menu/scan  → Menu sur place   : <MenuPage scanMode={true} /> + TableModal + suivi
  /cuisine    → Interface brigade : Kanban temps réel + mot de passe "cuisine2025"
```

---

## — LIMITES IMPORTANTES À DOCUMENTER DANS LE CODE —

1. **localStorage = même navigateur uniquement.** /admin modifie le menu → visible sur ce navigateur seulement. Pour diffuser : Exporter JSON → transmettre au développeur → mettre à jour DEFAULT_DATA.
2. **Suivi commandes = même appareil.** /menu/scan et /cuisine doivent tourner sur le même appareil (ex : tablette de caisse) pour une synchro temps réel. Pour multi-appareils : migrer vers Supabase Realtime ou Firebase.

**Prompt de migration vers Supabase (pour Lovable, ultérieurement) :**
> "Le système fonctionne bien sur le même appareil. Pour synchroniser /cuisine (tablette en cuisine) avec /menu/scan (téléphone du client), ajoute Supabase Realtime : remplace les fonctions getOrders() et saveOrders() par des subscriptions Supabase, en conservant exactement la même structure de données ORDER."

---

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
COMMENT UTILISER CE PROMPT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. Copier l'intégralité de ce document
2. Ouvrir Lovable (lovable.dev) → Nouveau projet React
3. Coller dans le chat de l'agent et lancer la génération
4. Si la génération est incomplète → générer volet par volet :
   - D'abord : site vitrine (/, /about, /contact, /menu)
   - Ensuite  : dashboard admin (/admin)
   - Ensuite  : menu scan (/menu/scan) avec TableModal + enregistrement commande + suivi
   - Enfin    : interface cuisine (/cuisine) avec Kanban + bip sonore
5. Tester /admin en tapant l'URL directement dans le navigateur (mot de passe : suya2025)
6. Tester /menu/scan : le TableModal doit bloquer l'accès — saisie manuelle du numéro de table
7. Tester /cuisine : connexion avec "cuisine2025" → ouvrir /menu/scan en parallèle → passer commande → voir arriver le ticket en cuisine
8. ⚠️ CHANGER les deux mots de passe dans le code avant toute mise en ligne publique

INFORMATIONS À CONFIRMER AVANT DÉPLOIEMENT :
→ Adresse exacte du restaurant à Lomé
→ Numéro WhatsApp format +228XXXXXXXX
→ Horaires d'ouverture
→ Compte Instagram officiel
→ Mot de passe admin (remplacer "suya2025")
→ Mot de passe cuisine (remplacer "cuisine2025")
→ URLs images si vous avez des photos personnelles (remplacent les URLs Unsplash)

Pour modifier ce prompt : précisez ce que vous voulez ajuster et je le mets à jour.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━