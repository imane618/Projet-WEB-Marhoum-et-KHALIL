/* =========================
   Products (18 produits)
========================= */

const products = [
  // Electronics
  {
    id: 'elec-1',
    name: 'MacBook Pro 16"',
    description: 'Puissant ordinateur portable avec puce M3 Pro, écran Liquid Retina XDR, 18h d\'autonomie.',
    price: 2499.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    stock: 15,
    rating: 4.9,
    reviews: 234,
    featured: true
  },
  {
    id: 'elec-2',
    name: 'iPhone 15 Pro Max',
    description: 'Le smartphone le plus avancé avec titane, A17 Pro et caméra 48MP.',
    price: 1199.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    stock: 42,
    rating: 4.8,
    reviews: 567
  },
  {
    id: 'elec-3',
    name: 'Sony WH-1000XM5',
    description: 'Casque premium avec réduction de bruit leader du marché et 30h d\'autonomie.',
    price: 349.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    stock: 78,
    rating: 4.7,
    reviews: 892
  },
  {
    id: 'elec-4',
    name: 'iPad Pro 12.9"',
    description: 'Tablette ultra-performante avec écran XDR et puce M2.',
    price: 1099.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    stock: 33,
    rating: 4.8,
    reviews: 445
  },
  {
    id: 'elec-5',
    name: 'Samsung Galaxy Watch 6',
    description: 'Montre connectée élégante avec suivi santé avancé.',
    price: 329.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    stock: 56,
    rating: 4.5,
    reviews: 321
  },
  {
    id: 'elec-6',
    name: 'Canon EOS R5',
    description: 'Appareil photo mirrorless professionnel 45MP avec vidéo 8K.',
    price: 3899.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    stock: 12,
    rating: 4.9,
    reviews: 178,
    featured: true
  },

  // Jewelry
  {
    id: 'jew-1',
    name: 'Collier Diamant Éternel',
    description: 'Pendentif en or blanc 18K serti d\'un diamant de 1 carat.',
    price: 4999.99,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500',
    stock: 5,
    rating: 5.0,
    reviews: 89,
    featured: true
  },
  {
    id: 'jew-2',
    name: 'Bague Saphir Royal',
    description: 'Bague en platine avec saphir bleu de Ceylan et diamants.',
    price: 3499.99,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500',
    stock: 8,
    rating: 4.9,
    reviews: 67
  },
  {
    id: 'jew-3',
    name: 'Bracelet Tennis Or',
    description: 'Bracelet tennis en or jaune 14K avec 3 carats de diamants.',
    price: 2799.99,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500',
    stock: 11,
    rating: 4.8,
    reviews: 134
  },
  {
    id: 'jew-4',
    name: 'Boucles Perles Tahiti',
    description: 'Boucles d\'oreilles perles noires de Tahiti 11mm.',
    price: 899.99,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500',
    stock: 23,
    rating: 4.7,
    reviews: 201
  },
  {
    id: 'jew-5',
    name: 'Montre Cartier Tank',
    description: 'Montre iconique en acier inoxydable, mouvement quartz.',
    price: 6500.00,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=500',
    stock: 4,
    rating: 4.9,
    reviews: 156
  },
  {
    id: 'jew-6',
    name: 'Alliance Éternité',
    description: 'Alliance tour complet en or rose avec diamants.',
    price: 1899.99,
    category: 'jewelry',
    image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=500',
    stock: 17,
    rating: 4.8,
    reviews: 243
  },

  // Clothing
  {
    id: 'cloth-1',
    name: 'Manteau Cachemire Luxe',
    description: 'Manteau long en cachemire italien double-face.',
    price: 1299.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500',
    stock: 14,
    rating: 4.8,
    reviews: 87,
    featured: true
  },
  {
    id: 'cloth-2',
    name: 'Costume Sur Mesure',
    description: 'Costume trois pièces en laine super 150s italienne.',
    price: 899.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500',
    stock: 22,
    rating: 4.7,
    reviews: 156
  },
  {
    id: 'cloth-3',
    name: 'Robe de Soirée Élégance',
    description: 'Robe longue en soie avec détails brodés à la main.',
    price: 749.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
    stock: 9,
    rating: 4.9,
    reviews: 203
  },
  {
    id: 'cloth-4',
    name: 'Sneakers Designer',
    description: 'Sneakers premium en cuir italien, semelle signature.',
    price: 450.00,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
    stock: 45,
    rating: 4.6,
    reviews: 412
  },
  {
    id: 'cloth-5',
    name: 'Sac Hermès Birkin',
    description: 'Sac iconique en cuir Togo avec ferrures dorées.',
    price: 8999.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500',
    stock: 3,
    rating: 5.0,
    reviews: 34
  },
  {
    id: 'cloth-6',
    name: 'Pull Cashmere Premium',
    description: 'Pull col roulé en pur cachemire mongolien.',
    price: 349.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500',
    stock: 38,
    rating: 4.7,
    reviews: 298
  }
];

const categories = [
  { id: 'electronics', name: 'Électronique', icon: 'laptop', color: 'gradient-primary' },
  { id: 'jewelry', name: 'Bijoux', icon: 'gem', color: 'gradient-secondary' },
  { id: 'clothing', name: 'Vêtements', icon: 'shirt', color: 'gradient-dark' }
];
/* =========================
   ✅ Dashboard data
========================= */
const salesData = [
  { name: 'Jan', sales: 4000, orders: 24 },
  { name: 'Fév', sales: 3000, orders: 18 },
  { name: 'Mar', sales: 5000, orders: 32 },
  { name: 'Avr', sales: 4500, orders: 28 },
  { name: 'Mai', sales: 6000, orders: 42 },
  { name: 'Juin', sales: 5500, orders: 38 },
];

const categoryData = [
  { name: 'Électronique', value: 45, color: 'hsl(199, 89%, 48%)' },
  { name: 'Bijoux', value: 30, color: 'hsl(280, 65%, 60%)' },
  { name: 'Vêtements', value: 25, color: 'hsl(38, 92%, 50%)' },
];


/* =========================
   Orders   + helpers
   ✅ 8 commandes comme screenshot:
   Total=8 / Pending=3 / Processing=2 / Delivered=3
========================= */
const orders = [
  // Livrées (3)
  {
    id: 'ORD-001',
    customer: { name: 'Jean Dupont', email: 'jean.dupont@email.com', phone: '+33 6 12 34 56 78', address: '15 Rue de la Paix, 75001 Paris' },
    items: [{ product: { id: 'elec-1', name: 'MacBook Pro 16"', price: 2499.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500', stock: 15, rating: 4.9, reviews: 234, description: '' }, quantity: 1, price: 2499.99 }],
    total: 2499.99,
    status: 'delivered',
    createdAt: new Date('2024-12-20T10:30:00'),
    updatedAt: new Date('2024-12-23T14:00:00')
  },
  {
    id: 'ORD-004',
    customer: { name: 'Sophie Bernard', email: 'sophie.bernard@email.com', phone: '+33 6 55 66 77 88', address: '23 Boulevard Haussmann, 75009 Paris' },
    items: [
      { product: { id: 'cloth-1', name: 'Manteau Cachemire Luxe', price: 1299.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500', stock: 14, rating: 4.8, reviews: 87, description: '' }, quantity: 1, price: 1299.99 },
      { product: { id: 'cloth-6', name: 'Pull Cashmere Premium', price: 349.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500', stock: 31, rating: 4.7, reviews: 189, description: '' }, quantity: 2, price: 699.98 }
    ],
    total: 1999.97,
    status: 'delivered',
    createdAt: new Date('2024-12-23T10:30:00'),
    updatedAt: new Date('2024-12-23T10:30:00')
  },
  {
    id: 'ORD-007',
    customer: { name: 'Nora Lambert', email: 'nora.lambert@email.com', phone: '+33 6 22 11 44 55', address: '12 Rue Nationale, 59000 Lille' },
    items: [{ product: { id: 'elec-5', name: 'Samsung Galaxy Watch 6', price: 329.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', stock: 56, rating: 4.5, reviews: 321, description: '' }, quantity: 1, price: 329.99 }],
    total: 329.99,
    status: 'delivered',
    createdAt: new Date('2024-12-19T16:10:00'),
    updatedAt: new Date('2024-12-20T09:30:00')
  },

  // En cours (2)
  {
    id: 'ORD-002',
    customer: { name: 'Marie Martin', email: 'marie.martin@email.com', phone: '+33 6 98 76 54 32', address: '42 Avenue des Champs-Élysées, 75008 Paris' },
    items: [
      { product: { id: 'jew-1', name: 'Collier Diamant Éternel', price: 4999.99, category: 'jewelry', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500', stock: 5, rating: 5.0, reviews: 89, description: '' }, quantity: 1, price: 4999.99 },
      { product: { id: 'jew-4', name: 'Boucles Perles Tahiti', price: 899.99, category: 'jewelry', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500', stock: 23, rating: 4.7, reviews: 201, description: '' }, quantity: 1, price: 899.99 }
    ],
    total: 5899.98,
    status: 'processing',
    createdAt: new Date('2024-12-24T15:45:00'),
    updatedAt: new Date('2024-12-25T09:00:00')
  },
  {
    id: 'ORD-006',
    customer: { name: 'Emma Leroy', email: 'emma.leroy@email.com', phone: '+33 6 77 88 99 10', address: '5 Rue Victor Hugo, 33000 Bordeaux' },
    items: [{ product: { id: 'elec-6', name: 'Canon EOS R5', price: 3899.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500', stock: 12, rating: 4.9, reviews: 178, description: '' }, quantity: 1, price: 3499.99 }],
    total: 3499.99,
    status: 'processing',
    createdAt: new Date('2024-12-25T14:20:00'),
    updatedAt: new Date('2024-12-25T14:20:00')
  },

  // En attente (3)
  {
    id: 'ORD-003',
    customer: { name: 'Pierre Durand', email: 'pierre.durand@email.com', phone: '+33 6 11 22 33 44', address: '8 Rue du Commerce, 69001 Lyon' },
    items: [{ product: { id: 'elec-3', name: 'Sony WH-1000XM5', price: 349.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500', stock: 78, rating: 4.7, reviews: 892, description: '' }, quantity: 2, price: 699.98 }],
    total: 699.98,
    status: 'pending',
    createdAt: new Date('2024-12-26T09:15:00'),
    updatedAt: new Date('2024-12-26T09:15:00')
  },
  {
    id: 'ORD-005',
    customer: { name: 'Lucas Petit', email: 'lucas.petit@email.com', phone: '+33 6 20 30 40 50', address: '18 Quai de la Tournelle, 75005 Paris' },
    items: [{ product: { id: 'elec-2', name: 'iPhone 15 Pro Max', price: 1199.99, category: 'electronics', image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500', stock: 42, rating: 4.8, reviews: 567, description: '' }, quantity: 1, price: 1199.99 }],
    total: 1199.99,
    status: 'pending',
    createdAt: new Date('2024-12-27T08:00:00'),
    updatedAt: new Date('2024-12-27T08:00:00')
  },
  {
    id: 'ORD-008',
    customer: { name: 'Camille Rousseau', email: 'camille.rousseau@email.com', phone: '+33 6 88 77 66 55', address: '3 Rue Sainte-Catherine, 13001 Marseille' },
    items: [{ product: { id: 'cloth-3', name: 'Robe de Soirée Élégance', price: 749.99, category: 'clothing', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500', stock: 9, rating: 4.9, reviews: 203, description: '' }, quantity: 1, price: 749.99 }],
    total: 749.99,
    status: 'pending',
    createdAt: new Date('2024-12-27T11:45:00'),
    updatedAt: new Date('2024-12-27T11:45:00')
  },
];

function getOrderStats(){
  return {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    delivered: orders.filter(o => o.status === 'delivered').length,
    revenue: orders.reduce((sum, o) => sum + o.total, 0)
  };
}

const statusConfig = {
  pending:   { label: 'En attente', cls: 'badge-status badge-pending' },
  processing:{ label: 'En cours',   cls: 'badge-status badge-processing' },
  delivered: { label: 'Livré',      cls: 'badge-status badge-delivered' }
};

function formatDateParts(d){
  const dt = new Date(d);
  const date = dt.toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' });
  const time = dt.toLocaleTimeString('fr-FR', { hour:'2-digit', minute:'2-digit' });
  return { date, time };
}

/* =========================
   ✅ Customers (8 clients comme screenshot)
   Total=8 / Actifs=6 / Inactifs=2 / Revenu=9921.99 €
========================= */
const customers = [
  { id:'cust-001', firstName:'Jean',   lastName:'Dupont',  email:'jean.dupont@email.com',   totalOrders:5, totalSpent:1250.00, status:'active' },
  { id:'cust-002', firstName:'Marie',  lastName:'Martin',  email:'marie.martin@email.com',  totalOrders:3, totalSpent:890.50,  status:'active' },
  { id:'cust-003', firstName:'Pierre', lastName:'Bernard', email:'pierre.bernard@email.com',totalOrders:8, totalSpent:2340.00, status:'active' },
  { id:'cust-004', firstName:'Sophie', lastName:'Petit',   email:'sophie.petit@email.com',  totalOrders:2, totalSpent:450.00,  status:'inactive' },
  { id:'cust-005', firstName:'Lucas',  lastName:'Moreau',  email:'lucas.moreau@email.com',  totalOrders:6, totalSpent:1780.25, status:'active' },
  { id:'cust-006', firstName:'Emma',   lastName:'Leroy',   email:'emma.leroy@email.com',    totalOrders:4, totalSpent:920.75,  status:'active' },
  { id:'cust-007', firstName:'Nora',   lastName:'Lambert', email:'nora.lambert@email.com',  totalOrders:1, totalSpent:329.99,  status:'active' },
  { id:'cust-008', firstName:'Camille',lastName:'Rousseau',email:'camille.rousseau@email.com',totalOrders:2,totalSpent:1960.50, status:'inactive' }
];

function getCustomerStats(){
  const total = customers.length;
  const active = customers.filter(c => c.status === 'active').length;
  const inactive = customers.filter(c => c.status === 'inactive').length;
  const revenue = customers.reduce((sum, c) => sum + Number(c.totalSpent || 0), 0);
  return { total, active, inactive, revenue };
}


/* =========================
   ✅ Persisted Admin Data (Produits / Clients)
   - Les produits/clients ajoutés via le dashboard sont sauvegardés en localStorage
========================= */
const STORAGE_CUSTOM_PRODUCTS = 'myshop_custom_products_v1';
const STORAGE_CUSTOM_CUSTOMERS = 'myshop_custom_customers_v1';
const STORAGE_CUSTOM_CATEGORIES = 'myshop_custom_categories_v1';
const STORAGE_CUSTOM_SUPPLIERS = 'myshop_custom_suppliers_v1';

function loadJsonArray(key){
  try{
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  }catch{
    return [];
  }
}
function saveJsonArray(key, arr){
  try{ localStorage.setItem(key, JSON.stringify(arr || [])); }catch{}
}

let customProducts = loadJsonArray(STORAGE_CUSTOM_PRODUCTS);
let customCustomers = loadJsonArray(STORAGE_CUSTOM_CUSTOMERS);

// --- ✅ Catégories & Fournisseurs (persistés) ---
// --- ✅ Catégories (persistées avec style fournisseur) ---
const DEFAULT_CATEGORIES = [
  { id: 'cat-electronics', slug: 'electronics', name: 'Électronique' },
  { id: 'cat-jewelry', slug: 'jewelry', name: 'Bijoux' },
  { id: 'cat-clothing', slug: 'clothing', name: 'Vêtements' },
];

let managedCategories = loadJsonArray(STORAGE_CUSTOM_CATEGORIES);

// Si aucune donnée n'existe encore (premier chargement), on utilise les défauts
if(!managedCategories || managedCategories.length === 0){
  managedCategories = DEFAULT_CATEGORIES.slice();
  saveJsonArray(STORAGE_CUSTOM_CATEGORIES, managedCategories);
}

// Fonction pour sauvegarder les changements (à appeler après chaque ajout/suppression)
function persistCategories(){ 
  saveJsonArray(STORAGE_CUSTOM_CATEGORIES, managedCategories); 
}

/* =========================
   Fournisseurs (Suppliers)
========================= */
let suppliers = [
  {
    id: 'sup-1',
    name: 'TechLogistics Europe',
    contact: 'Jean Dupont',
    email: 'contact@techlogistics.eu',
    phone: '+33 1 45 22 33 44',
    address: '12 Rue de l\'Innovation, Paris',
    category: 'Electronics'
  },
  {
    id: 'sup-2',
    name: 'Global Fashion Distri',
    contact: 'Sophie Martin',
    email: 'sales@globalfashion.com',
    phone: '+33 4 91 50 60 70',
    address: '45 Avenue de la Mode, Lyon',
    category: 'Fashion'
  },
  {
    id: 'sup-3',
    name: 'EcoHome Solutions',
    contact: 'Marc Lefebvre',
    email: 'info@ecohome.fr',
    phone: '+33 2 40 88 99 00',
    address: '8 Boulevard Vert, Nantes',
    category: 'Home'
  },
  {
    id: 'sup-4',
    name: 'SportMaster Wholesale',
    contact: 'Lucie Bernard',
    email: 'pro@sportmaster.com',
    phone: '+33 5 56 11 22 33',
    address: '22 Allée du Stade, Bordeaux',
    category: 'Sports'
  },
  {
    id: 'sup-5',
    name: 'Premium Gadgets Ltd',
    contact: 'Kevin Smith',
    email: 'support@premiumgadgets.com',
    phone: '+44 20 7946 0958',
    address: 'Oxford Street, London',
    category: 'Electronics'
  }
];
// Hydrate les tableaux principaux (sans doublons)
for(const p of customProducts){
  if(p && p.id && !products.some(x => x.id === p.id)) products.push(p);
}
for(const c of customCustomers){
  if(c && c.id && !customers.some(x => x.id === c.id)) customers.push(c);
}

function persistCustomProducts(){ saveJsonArray(STORAGE_CUSTOM_PRODUCTS, customProducts); }
function persistCustomCustomers(){ saveJsonArray(STORAGE_CUSTOM_CUSTOMERS, customCustomers); }
function persistCustomProducts(){ saveJsonArray(STORAGE_CUSTOM_PRODUCTS, customProducts); }
function persistCustomCustomers(){ saveJsonArray(STORAGE_CUSTOM_CUSTOMERS, customCustomers); }

function persistCategories(){ saveJsonArray(STORAGE_CUSTOM_CATEGORIES, managedCategories); }
function persistSuppliers(){ saveJsonArray(STORAGE_CUSTOM_SUPPLIERS, suppliers); }

function makeId(prefix){
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`;
}
/* =========================
   Language System (FR/EN/AR)
========================= */
const STORAGE_LANG = 'myshop_language_v1';
let currentLang = localStorage.getItem(STORAGE_LANG) || 'fr';

// Translations dictionary
const translations = {
  fr: {
    // Shop
    newCollection: 'Nouvelle Collection 2024',
    heroTitle: 'Découvrez le',
    heroTitleHighlight: 'Luxe Moderne',
    heroDesc: 'Explorez notre sélection exclusive de produits premium. Électronique, bijoux et mode de haute qualité.',
    exploreCollection: 'Explorer la Collection',
    seeNewArrivals: 'Voir les Nouveautés',
    premiumProducts: 'Produits Premium',
    categories: 'Catégories',
    customerSupport: 'Support Client',
    productsAvailable: 'produits disponibles',
    featured: 'Vedette',
    limitedStock: 'Stock limité',
    addToCart: 'Ajouter au panier',
    view: 'Voir',
    add: 'Ajouter',
    cart: 'Panier',
    emptyCart: 'Votre panier est vide',
    addedToCart: 'ajouté au panier',
    checkout: 'Commander',
    clearCart: 'Vider le panier',
    total: 'Total',
    
    // Admin
    adminLogin: 'Connexion Admin',
    useCredentials: 'Utilisez',
    username: 'Nom d\'utilisateur',
    password: 'Mot de passe',
    login: 'Se connecter',
    backToShop: 'Retour boutique',
    wrongCredentials: 'Identifiants incorrects. Utilisez admin/admin',
    
    dashboard: 'Dashboard',
    products: 'Produits',
    orders: 'Commandes',
    customers: 'Clients',
    settings: 'Paramètres',
    viewShop: 'Voir la boutique',
    logout: 'Déconnexion',
    
    // Status
    pending: 'En attente',
    processing: 'En cours',
    delivered: 'Livré',
    
    // Theme
    lightMode: 'Mode clair',
    darkMode: 'Mode sombre',
    
    // Products
    electronics: 'Électronique',
    jewelry: 'Bijoux',
    clothing: 'Vêtements'
  },
  
  en: {
    // Shop
    newCollection: 'New Collection 2024',
    heroTitle: 'Discover',
    heroTitleHighlight: 'Modern Luxury',
    heroDesc: 'Explore our exclusive selection of premium products. Electronics, jewelry and high-quality fashion.',
    exploreCollection: 'Explore Collection',
    seeNewArrivals: 'See New Arrivals',
    premiumProducts: 'Premium Products',
    categories: 'Categories',
    customerSupport: 'Customer Support',
    productsAvailable: 'products available',
    featured: 'Featured',
    limitedStock: 'Limited Stock',
    addToCart: 'Add to cart',
    view: 'View',
    add: 'Add',
    cart: 'Cart',
    emptyCart: 'Your cart is empty',
    addedToCart: 'added to cart',
    checkout: 'Checkout',
    clearCart: 'Clear cart',
    total: 'Total',
    
    // Admin
    adminLogin: 'Admin Login',
    useCredentials: 'Use',
    username: 'Username',
    password: 'Password',
    login: 'Login',
    backToShop: 'Back to shop',
    wrongCredentials: 'Invalid credentials. Use admin/admin',
    
    dashboard: 'Dashboard',
    products: 'Products',
    orders: 'Orders',
    customers: 'Customers',
    settings: 'Settings',
    viewShop: 'View shop',
    logout: 'Logout',
    
    // Status
    pending: 'Pending',
    processing: 'Processing',
    delivered: 'Delivered',
    
    // Theme
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    
    // Products
    electronics: 'Electronics',
    jewelry: 'Jewelry',
    clothing: 'Clothing'
  },
  
  ar: {
    // Shop
    newCollection: 'المجموعة الجديدة 2024',
    heroTitle: 'اكتشف',
    heroTitleHighlight: 'الرفاهية الحديثة',
    heroDesc: 'استكشف مجموعتنا الحصرية من المنتجات المميزة. إلكترونيات، مجوهرات وأزياء عالية الجودة.',
    exploreCollection: 'استكشف المجموعة',
    seeNewArrivals: 'شاهد الوافدين الجدد',
    premiumProducts: 'منتجات مميزة',
    categories: 'فئات',
    customerSupport: 'دعم العملاء',
    productsAvailable: 'منتج متاح',
    featured: 'مميز',
    limitedStock: 'مخزون محدود',
    addToCart: 'أضف إلى السلة',
    view: 'عرض',
    add: 'إضافة',
    cart: 'السلة',
    emptyCart: 'سلة التسوق فارغة',
    addedToCart: 'أضيف إلى السلة',
    checkout: 'الدفع',
    clearCart: 'تفريغ السلة',
    total: 'الإجمالي',
    
    // Admin
    adminLogin: 'تسجيل دخول المشرف',
    useCredentials: 'استخدم',
    username: 'اسم المستخدم',
    password: 'كلمة المرور',
    login: 'تسجيل الدخول',
    backToShop: 'العودة للمتجر',
    wrongCredentials: 'بيانات الاعتماد غير صالحة. استخدم admin/admin',
    
    dashboard: 'لوحة التحكم',
    products: 'المنتجات',
    orders: 'الطلبات',
    customers: 'العملاء',
    settings: 'الإعدادات',
    viewShop: 'عرض المتجر',
    logout: 'تسجيل الخروج',
    
    // Status
    pending: 'قيد الانتظار',
    processing: 'قيد المعالجة',
    delivered: 'تم التسليم',
    
    // Theme
    lightMode: 'الوضع الفاتح',
    darkMode: 'الوضع الداكن',
    
    // Products
    electronics: 'إلكترونيات',
    jewelry: 'مجوهرات',
    clothing: 'ملابس'
  }
};

// Language helper functions
function t(key) {
  return translations[currentLang]?.[key] || translations['fr'][key] || key;
}

function getCurrentLang() {
  return currentLang;
}

function setLanguage(lang) {
  if (translations[lang]) {
    currentLang = lang;
    localStorage.setItem(STORAGE_LANG, lang);
    
    // Update UI immediately
    updateLanguageUI();
    
    // Re-render current page if needed
    if (getRoute() === '#/') {
      renderShop();
      updateCartUI();
    }
  }
}

function updateLanguageUI() {
  // Update theme toggle text
  const isDark = document.documentElement.classList.contains('dark');
  if (themeToggle) {
    themeToggle.textContent = isDark ? t('lightMode') : t('darkMode');
  }
  
  // Update admin theme button if exists
  const adminThemeBtn = document.getElementById('adminThemeBtn');
  if (adminThemeBtn) {
    adminThemeBtn.textContent = isDark ? t('lightMode') : t('darkMode');
  }
  
  // Update language selector display
  const langDisplay = document.getElementById('langDisplay');
  if (langDisplay) {
    const langNames = { fr: 'FR', en: 'EN', ar: 'ع' };
    langDisplay.textContent = langNames[currentLang] || 'FR';
  }
}

function initLanguage() {
  const savedLang = localStorage.getItem(STORAGE_LANG);
  if (savedLang && translations[savedLang]) {
    currentLang = savedLang;
  } else {
    // Try to detect browser language
    const browserLang = navigator.language.split('-')[0];
    if (translations[browserLang]) {
      currentLang = browserLang;
      localStorage.setItem(STORAGE_LANG, browserLang);
    }
  }
}

// Product translation helper
function getProductTranslation(productName) {
  // This is a simple translation mapping
  const productTranslations = {
    // French to other languages
    'fr': {
      'en': {
        'MacBook Pro 16"': 'MacBook Pro 16"',
        'iPhone 15 Pro Max': 'iPhone 15 Pro Max',
        'Sony WH-1000XM5': 'Sony WH-1000XM5',
        'iPad Pro 12.9"': 'iPad Pro 12.9"',
        'Samsung Galaxy Watch 6': 'Samsung Galaxy Watch 6',
        'Canon EOS R5': 'Canon EOS R5',
        'Collier Diamant Éternel': 'Eternal Diamond Necklace',
        'Bague Saphir Royal': 'Royal Sapphire Ring',
        'Bracelet Tennis Or': 'Gold Tennis Bracelet',
        'Boucles Perles Tahiti': 'Tahiti Pearl Earrings',
        'Montre Cartier Tank': 'Cartier Tank Watch',
        'Alliance Éternité': 'Eternity Wedding Band',
        'Manteau Cachemire Luxe': 'Luxury Cashmere Coat',
        'Costume Sur Mesure': 'Tailored Suit',
        'Robe de Soirée Élégance': 'Elegant Evening Dress',
        'Sneakers Designer': 'Designer Sneakers',
        'Sac Hermès Birkin': 'Hermès Birkin Bag',
        'Pull Cashmere Premium': 'Premium Cashmere Sweater'
      },
      'ar': {
        'MacBook Pro 16"': 'ماك بوك برو 16 بوصة',
        'iPhone 15 Pro Max': 'آيفون 15 برو ماكس',
        'Sony WH-1000XM5': 'سوني WH-1000XM5',
        'iPad Pro 12.9"': 'آيباد برو 12.9 بوصة',
        'Samsung Galaxy Watch 6': 'سامسونج جالاكسي ووتش 6',
        'Canon EOS R5': 'كانون EOS R5',
        'Collier Diamant Éternel': 'قلادة الماس الأبدية',
        'Bague Saphir Royal': 'خاتم الياقوت الملكي',
        'Bracelet Tennis Or': 'سوار التنس الذهبي',
        'Boucles Perles Tahiti': 'أقراط لؤلؤ تاهيتي',
        'Montre Cartier Tank': 'ساعة كارتيه تانك',
        'Alliance Éternité': 'خاتم الزواج الأبدي',
        'Manteau Cachemire Luxe': 'معطف كشمير فاخر',
        'Costume Sur Mesure': 'بدلة مخصصة',
        'Robe de Soirée Élégance': 'فستان سهرة أنيق',
        'Sneakers Designer': 'حذاء رياضي مصمم',
        'Sac Hermès Birkin': 'حقيبة هيرميس بيركين',
        'Pull Cashmere Premium': 'سترة كشمير مميزة'
      }
    }
  };
  
  const targetLang = currentLang;
  if (targetLang === 'fr') {
    return { name: productName, description: '' };
  }
  
  const translation = productTranslations['fr']?.[targetLang]?.[productName];
  return { 
    name: translation || productName, 
    description: ''
  };
}

function getCategoryTranslation(categoryId) {
  const categoryMap = {
    'electronics': t('electronics'),
    'jewelry': t('jewelry'),
    'clothing': t('clothing')
  };
  return categoryMap[categoryId] || categoryId;
}

/* =========================
   ✅ Settings state (localStorage)
========================= */
const STORAGE_CART = 'myshop_cart_v1';
const STORAGE_AUTH = 'myshop_auth_v1';
const STORAGE_THEME = 'myshop_theme_v1';
const STORAGE_SETTINGS = 'myshop_settings_v1';

const DEFAULT_SETTINGS = {
  profile: {
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@mymanager.com',
    phone: '+33 6 12 34 56 78',
    avatar: ''
  },
  notifications: {
    emailOrders: true,
    emailStock: true,
    emailNewCustomers: false,
    pushOrders: true,
    pushStock: false,
    pushNewCustomers: false,
    dailyReport: true,
    weeklyReport: true
  },
  shopPreferences: {
    shopName: 'MyManager Store',
    description: 'Votre boutique en ligne pour électronique, bijoux et vêtements de qualité.',
    currency: 'EUR',
    language: 'fr',
    timezone: 'Europe/Paris',
    enableReviews: true,
    enableWishlist: true,
    maintenanceMode: false,
    freeShippingThreshold: '50',
    defaultTaxRate: '20'
  }
};

function loadSettings(){
  try{
    const raw = localStorage.getItem(STORAGE_SETTINGS);
    if(!raw) return structuredClone(DEFAULT_SETTINGS);
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_SETTINGS.profile, ...(parsed.profile || {}) },
      notifications: { ...DEFAULT_SETTINGS.notifications, ...(parsed.notifications || {}) },
      shopPreferences: { ...DEFAULT_SETTINGS.shopPreferences, ...(parsed.shopPreferences || {}) }
    };
  }catch{
    return structuredClone(DEFAULT_SETTINGS);
  }
}
function saveSettings(){
  localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(settings));
}
let settings = loadSettings();

/* =========================
   State (cart + auth + theme)
========================= */
let cart = loadCart();
let isAuthenticated = localStorage.getItem(STORAGE_AUTH) === '1';

function loadCart(){
  try{ return JSON.parse(localStorage.getItem(STORAGE_CART) || '{}') || {}; }
  catch{ return {}; }
}
function saveCart(){ localStorage.setItem(STORAGE_CART, JSON.stringify(cart)); }
function setAuth(val){
  isAuthenticated = val;
  localStorage.setItem(STORAGE_AUTH, val ? '1' : '0');
}

function moneyEUR(n){
  return Number(n || 0).toLocaleString('fr-FR', { style:'currency', currency:'EUR' });
}
function totalItems(){ return Object.values(cart).reduce((a,b)=>a+b,0); }
function totalPrice(){
  let total = 0;
  for(const [id, qty] of Object.entries(cart)){
    const p = products.find(x=>x.id===id);
    if(p) total += p.price * qty;
  }
  return total;
}

// --- À AJOUTER APRÈS totalPrice() ---

function handleCheckout() {
  if (Object.keys(cart).length === 0) {
    toast(t('emptyCart')); // Utilise votre système de traduction
    return;
  }

  // Création de la commande
  const newOrder = {
    id: 'ORD-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
    customer: { 
      name: 'Client Invité', 
      // ⚠️ Email unique pour éviter les doublons si plusieurs commandes "invité"
      // (et pour permettre d'ajouter chaque nouveau client automatiquement)
      email: `invite+${Date.now().toString(36)}@email.com`,
      phone: 'N/A',
      address: 'Vente en ligne'
    },
    items: Object.entries(cart).map(([id, qty]) => {
      const p = products.find(x => x.id === id);
      return { product: { ...p }, quantity: qty, price: p.price };
    }),
    total: totalPrice(),
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // ✅ Synchroniser le client: lorsqu'une commande est passée,
  // le client s'ajoute (ou se met à jour) dans la table Clients (admin).
  try{
    const custEmail = String(newOrder.customer?.email || '').trim().toLowerCase();
    const fullName = String(newOrder.customer?.name || '').trim();
    const { firstName, lastName } = splitFullName(fullName);
    const orderTotal = Number(newOrder.total || 0);

    if(custEmail){
      // 1) Si existe déjà -> update
      const existing = customers.find(c => String(c.email || '').toLowerCase() === custEmail);
      if(existing){
        existing.totalOrders = Number(existing.totalOrders || 0) + 1;
        existing.totalSpent = Math.round((Number(existing.totalSpent || 0) + orderTotal) * 100) / 100;
        existing.status = existing.status || 'active';

        // si c'est un client custom (persisté), on met à jour la copie aussi
        const customIdx = customCustomers.findIndex(c => c && String(c.email || '').toLowerCase() === custEmail);
        if(customIdx !== -1){
          customCustomers[customIdx] = { ...customCustomers[customIdx], ...existing };
          persistCustomCustomers();
        }
      }else{
        // 2) Sinon -> create
        const customer = {
          id: makeId('cust'),
          firstName: firstName || 'Client',
          lastName: lastName || 'Invité',
          email: custEmail,
          phone: String(newOrder.customer?.phone || ''),
          address: String(newOrder.customer?.address || ''),
          totalOrders: 1,
          totalSpent: Math.round(orderTotal * 100) / 100,
          status: 'active'
        };

        customers.push(customer);
        customCustomers.push(customer);
        persistCustomCustomers();
      }
    }
  }catch{}

  // Ajout au début du tableau orders
  orders.unshift(newOrder); 

  // Optionnel : Sauvegarde si vous avez implémenté le stockage des commandes
  // saveJsonArray('myshop_orders_v1', orders); 

  // Réinitialisation
  cart = {};
  saveCart();
  updateCartUI();
  toggleCart(false);

  toast("Commande " + newOrder.id + " validée !");

  // Rafraîchir l'interface si l'admin regarde les commandes
  if (window.location.hash === '#/admin/orders') {
    renderAdminOrders();
  }

  // ✅ Si l'admin est sur la page Clients, on rafraîchit la table pour afficher le nouveau client
  if (window.location.hash === '#/admin/customers') {
    renderAdminCustomers();
  }
}


/* =========================
   ✅ Admin Products State
========================= */
const ADMIN_PRODUCTS_PAGE_SIZE = 6;
let adminProductsState = {
  q: '',
  category: 'all',
  sortKey: 'name', // name | price | stock
  sortDir: 'asc',  // asc | desc
  page: 1
};

/* =========================
   ✅ Admin Orders State (comme screenshot)
========================= */
const ADMIN_ORDERS_PAGE_SIZE = 6;
let adminOrdersState = {
  q: '',
  status: 'all',
  dateFrom: '',
  dateTo: '',
  page: 1
};

/* =========================
   ✅ Admin Customers State (comme screenshot)
========================= */
const ADMIN_CUSTOMERS_PAGE_SIZE = 6;
let adminCustomersState = {
  q: '',
  status: 'all', // all | active | inactive
  page: 1
};

/* =========================
   DOM refs
========================= */
const app = document.getElementById('app');

const overlay = document.getElementById('overlay');
const cartDrawer = document.getElementById('cartDrawer');
const cartBtn = document.getElementById('cartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsEl = document.getElementById('cartItems');
const cartFooter = document.getElementById('cartFooter');
const cartTotalEl = document.getElementById('cartTotal');
const cartTitle = document.getElementById('cartTitle');
const cartCountBadge = document.getElementById('cartCountBadge');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuBackdrop = document.getElementById('mobileMenuBackdrop');
const closeMobileMenuBtn = document.getElementById('closeMobileMenu');
const themeToggle = document.getElementById('themeToggle');

const toastEl = document.getElementById('toast');

// Dans la section où vous initialisez vos boutons (souvent en bas du fichier)
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', handleCheckout);
}

/* ✅ anti-bug: menu caché au chargement */
if (mobileMenu) mobileMenu.hidden = true;

/* =========================
   UI helpers
========================= */
function toast(msg){
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(()=>{ toastEl.hidden = true; }, 1600);
}


/* =========================
   ✅ Modals (Ajout Produit / Client)
========================= */
function openFormModal({ title, formId, bodyHtml, submitLabel = 'Ajouter' }){
  const overlayEl = document.createElement('div');
  overlayEl.className = 'modal-overlay';
  overlayEl.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
      <div class="modal-head">
        <h3>${escapeHtml(title)}</h3>
        <button class="icon-btn" type="button" data-close="1" aria-label="Fermer">
          <i data-lucide="x"></i>
        </button>
      </div>

      <form id="${formId}">
        <div class="modal-body">
          ${bodyHtml}
        </div>

        <div class="modal-foot">
          <button class="btn btn-outline" type="button" data-cancel="1">Annuler</button>
          <button class="btn btn-gradient" type="submit">${escapeHtml(submitLabel)}</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(overlayEl);
  try{ refreshIcons(); }catch{}

  const close = ()=>{
    document.removeEventListener('keydown', onKey);
    overlayEl.remove();
  };

  const onKey = (e)=>{ if(e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);

  overlayEl.addEventListener('click', (e)=>{ if(e.target === overlayEl) close(); });
  overlayEl.querySelector('[data-close]')?.addEventListener('click', close);
  overlayEl.querySelector('[data-cancel]')?.addEventListener('click', close);

  const form = overlayEl.querySelector(`#${formId}`);
  const firstInput = form?.querySelector('input, select, textarea');
  if(firstInput) firstInput.focus();

  return { overlayEl, form, close };
}

function openProductModal(){
  const bodyHtml = `
    <div>
      <div class="label">Nom *</div>
      <input class="input" name="name" placeholder="Nom du produit" required />
    </div>

    <div class="form-grid-2">
      <div>
        <div class="label">Prix (€) *</div>
        <input class="input" name="price" type="number" min="0" step="0.01" value="0" required />
      </div>
      <div>
        <div class="label">Stock</div>
        <input class="input" name="stock" type="number" min="0" step="1" value="0" />
      </div>
    </div>

    <div>
      <div class="label">Catégorie</div>
      <select class="input" name="category">
        <option value="electronics">Électronique</option>
        <option value="jewelry">Bijoux</option>
        <option value="clothing">Vêtements</option>
      </select>
    </div>

    <div>
      <div class="label">URL de l'image</div>
      <input class="input" name="image" placeholder="https://..." />
    </div>

    <div>
      <div class="label">Description</div>
      <textarea class="input" name="description" placeholder="Description du produit..." rows="4"></textarea>
    </div>
  `;

  const { form, close } = openFormModal({
    title: 'Nouveau produit',
    formId: 'productCreateForm',
    bodyHtml,
    submitLabel: 'Ajouter'
  });

  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);

    const name = String(fd.get('name') || '').trim();
    const price = Number(fd.get('price'));
    const stockRaw = String(fd.get('stock') ?? '0');
    const stock = Math.max(0, parseInt(stockRaw, 10) || 0);
    const category = String(fd.get('category') || 'electronics');
    const image = String(fd.get('image') || '').trim() || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500';
    const description = String(fd.get('description') || '').trim();

    if(!name){
      toast('Veuillez saisir le nom du produit.');
      return;
    }
    if(!Number.isFinite(price) || price < 0){
      toast('Veuillez saisir un prix valide.');
      return;
    }

    const product = {
      id: makeId('prod'),
      name,
      description,
      price: Math.round(price * 100) / 100,
      category,
      image,
      stock,
      rating: 0,
      reviews: 0,
      featured: false
    };

    products.push(product);
    customProducts.push(product);
    persistCustomProducts();

    close();
    toast('Produit ajouté ✔');

    // Rafraîchir l'UI si on est dans l'admin
    if(String(getRoute?.() || location.hash).startsWith('#/admin/products')){
      renderAdminProducts();
    }else if(String(getRoute?.() || location.hash) === '#/'){
      renderShop();
      refreshIcons();
    }
  });
}

function splitFullName(full){
  const parts = String(full || '').trim().split(/\s+/).filter(Boolean);
  if(parts.length === 0) return { firstName:'', lastName:'' };
  if(parts.length === 1) return { firstName: parts[0], lastName: '' };
  return { firstName: parts[0], lastName: parts.slice(1).join(' ') };
}

function openCustomerModal(){
  const bodyHtml = `
    <div>
      <div class="label">Nom complet *</div>
      <input class="input" name="fullName" placeholder="Nom et prénom" required />
    </div>

    <div>
      <div class="label">Email *</div>
      <input class="input" name="email" type="email" placeholder="email@exemple.com" required />
    </div>

    <div>
      <div class="label">Téléphone</div>
      <input class="input" name="phone" placeholder="+33 6 12 34 56 78" />
    </div>

    <div>
      <div class="label">Adresse</div>
      <input class="input" name="address" placeholder="Rue, numéro..." />
    </div>

    <div>
      <div class="label">Ville</div>
      <input class="input" name="city" placeholder="Paris" />
    </div>
  `;

  const { form, close } = openFormModal({
    title: 'Nouveau client',
    formId: 'customerCreateForm',
    bodyHtml,
    submitLabel: 'Ajouter'
  });

  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);

    const fullName = String(fd.get('fullName') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const address = String(fd.get('address') || '').trim();
    const city = String(fd.get('city') || '').trim();

    const { firstName, lastName } = splitFullName(fullName);

    if(!firstName || !email){
      toast('Veuillez saisir le nom complet et un email valide.');
      return;
    }

    // Empêche les doublons par email
    if(customers.some(c => String(c.email || '').toLowerCase() === email.toLowerCase())){
      toast('Un client avec cet email existe déjà.');
      return;
    }

    const customer = {
      id: makeId('cust'),
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      totalOrders: 0,
      totalSpent: 0,
      status: 'active'
    };

    customers.push(customer);
    customCustomers.push(customer);
    persistCustomCustomers();

    close();
    toast('Client ajouté ✔');

    if(String(getRoute?.() || location.hash).startsWith('#/admin/customers')){
      renderAdminCustomers();
    }
  });
}

function openDrawer(){
  overlay.hidden = false;
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden','false');
}
function closeDrawer(){
  overlay.hidden = true;
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden','true');
}

/* Mobile menu */
function openMobileMenu(){ mobileMenu.hidden = false; }
function closeMobile(){ mobileMenu.hidden = true; }

function applyThemeFromStorage(){
  const tm = localStorage.getItem(STORAGE_THEME) || 'light';
  document.documentElement.classList.toggle('dark', tm === 'dark');
  updateLanguageUI(); // This will set the correct text in current language
}
function toggleTheme(){
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem(STORAGE_THEME, isDark ? 'light' : 'dark');
  applyThemeFromStorage();
  if(getRoute() === '#/admin') requestAnimationFrame(() => initDashboardCharts());

}
/* =========================
   Cart actions
========================= */
function addToCart(productId){
  cart[productId] = (cart[productId] || 0) + 1;
  saveCart();
  updateCartUI();
  const product = products.find(p=>p.id===productId);
  const trans = getProductTranslation(product?.name);
  toast(`${trans.name} ${t('addedToCart')}`);
}
function removeFromCart(productId){
  delete cart[productId];
  saveCart();
  updateCartUI();
}
function updateQty(productId, nextQty){
  if(nextQty <= 0){ removeFromCart(productId); return; }
  cart[productId] = nextQty;
  saveCart();
  updateCartUI();
}
function clearCart(){ cart = {}; saveCart(); updateCartUI(); }

/* =========================
   Render: Shop
========================= */
function renderHero(){
  const isRtl = getCurrentLang() === 'ar';
  const iconStyle = isRtl ? 'width:18px;height:18px;margin-right:8px' : 'width:18px;height:18px;margin-left:8px';
  
  return `
    <section class="hero">
      <div class="blob1"></div>
      <div class="blob2"></div>

      <div class="container hero-inner">
        <div class="hero-badge">
          <i data-lucide="sparkles" style="width:16px;height:16px"></i>
          ${t('newCollection')}
        </div>

        <h1>${t('heroTitle')} <span class="text-gradient">${t('heroTitleHighlight')}</span></h1>

        <p>${t('heroDesc')}</p>

        <div class="hero-actions">
          <button class="btn btn-gradient btn-xl" id="scrollToProducts" type="button">
            ${t('exploreCollection')}
            <i data-lucide="${isRtl ? 'arrow-left' : 'arrow-right'}" style="${iconStyle}"></i>
          </button>
          <button class="btn btn-outline btn-xl" id="scrollToFeatured" type="button">
            ${t('seeNewArrivals')}
          </button>
        </div>

        <div class="hero-stats">
          <div class="stat"><div class="n">18+</div><div class="t">${t('premiumProducts')}</div></div>
          <div class="stat"><div class="n">3</div><div class="t">${t('categories')}</div></div>
          <div class="stat"><div class="n">24/7</div><div class="t">${t('customerSupport')}</div></div>
        </div>
      </div>
    </section>
  `;
}

function renderCategorySection(cat){
  const list = products.filter(p => p.category === cat.id);
  const catName = getCategoryTranslation(cat.id);
  return `
    <section class="section" id="${cat.id}">
      <div class="container">
        <div class="section-head">
          <div class="section-icon ${cat.color}">
            <i data-lucide="${cat.icon}"></i>
          </div>
          <div class="section-title">
            <h2>${catName}</h2>
            <p>${list.length} ${t('productsAvailable')}</p>
          </div>
        </div>

        <div class="grid">
          ${list.map((p)=>renderProductCard(p)).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProductCard(p){
  const trans = getProductTranslation(p.name);
  const featuredBadge = p.featured ? `<span class="badge badge-featured gradient-primary">${t('featured')}</span>` : '';
  const lowStockBadge = (p.stock < 10) ? `<span class="badge badge-destructive">${t('limitedStock')}</span>` : '';
  return `
    <article class="card">
      <div class="card-media">
        <img src="${p.image}" alt="${escapeHtml(trans.name)}" loading="lazy" />
        <div class="card-overlay"></div>

        <div class="card-badges">
          <div>${featuredBadge}</div>
          <div>${lowStockBadge}</div>
        </div>

        <div class="card-fab">
          <button class="fab-btn" data-add="${p.id}" aria-label="${t('addToCart')}" type="button">
            <i data-lucide="shopping-cart"></i>
          </button>
          <button class="fab-btn" data-view="${p.id}" aria-label="${t('view')}" type="button">
            <i data-lucide="eye"></i>
          </button>
        </div>
      </div>

      <div class="card-body">
        <div class="rating-row">
          <svg class="star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
          </svg>
          <span>${p.rating.toFixed(1)}</span>
          <span class="muted">(${p.reviews})</span>
        </div>

        <div class="card-title">${escapeHtml(trans.name)}</div>
        <div class="card-desc">${escapeHtml(trans.description || p.description)}</div>

        <div class="card-bottom">
          <div class="price">${moneyEUR(p.price)}</div>
          <button class="btn btn-gradient btn-sm" data-add="${p.id}" type="button">${t('add')}</button>
        </div>
      </div>
    </article>
  `;
}

function renderShop(){
  app.innerHTML = `
    ${renderHero()}
    ${categories.map(renderCategorySection).join('')}
  `;

  document.getElementById('scrollToProducts')?.addEventListener('click', ()=>{
    document.getElementById('electronics')?.scrollIntoView({ behavior:'smooth' });
  });

  document.getElementById('scrollToFeatured')?.addEventListener('click', ()=>{
    const firstFeatured = products.find(p=>p.featured);
    if(firstFeatured){
      document.querySelector(`[data-view="${firstFeatured.id}"]`)?.closest('.card')?.scrollIntoView({ behavior:'smooth', block:'center' });
    }else{
      document.getElementById('electronics')?.scrollIntoView({ behavior:'smooth' });
    }
  });

  app.querySelectorAll('[data-add]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-add');
      addToCart(id);
    });
  });

  app.querySelectorAll('[data-view]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-view');
      const p = products.find(x=>x.id===id);
      if(p) toast(`${p.name} — ${moneyEUR(p.price)}`);
    });
  });

  if(location.hash.includes('#electronics')) document.getElementById('electronics')?.scrollIntoView({behavior:'smooth'});
  if(location.hash.includes('#jewelry')) document.getElementById('jewelry')?.scrollIntoView({behavior:'smooth'});
  if(location.hash.includes('#clothing')) document.getElementById('clothing')?.scrollIntoView({behavior:'smooth'});
}

/* =========================
   Admin layout + pages
========================= */
function renderAdminLogin(){
  app.innerHTML = `
    <section class="login-wrap">
      <div class="blobA"></div>
      <div class="blobB"></div>

      <div class="admin-card login-card glass">
        <h2 style="margin-bottom:6px">Connexion Admin</h2>
        <p style="opacity:.75;margin-bottom:14px">Utilisez <b>admin / admin</b></p>

        <div class="alert" id="loginError" hidden></div>

        <form class="form" id="loginForm">
          <div>
            <div class="label">Nom d’utilisateur</div>
            <input class="input" name="username" placeholder="admin" autocomplete="username" required />
          </div>
          <div>
            <div class="label">Mot de passe</div>
            <input class="input" name="password" placeholder="admin" type="password" autocomplete="current-password" required />
          </div>

          <button class="btn btn-gradient btn-lg w-full" type="submit">Se connecter</button>
          <button class="btn btn-outline w-full" type="button" id="backToShop">Retour boutique</button>
        </form>
      </div>
    </section>
  `;

  document.getElementById('backToShop')?.addEventListener('click', ()=>navigate('#/'));
  document.getElementById('loginForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const u = String(fd.get('username') || '');
    const p = String(fd.get('password') || '');
    const err = document.getElementById('loginError');

    if(u === 'admin' && p === 'admin'){
      setAuth(true);
      navigate('#/admin');
    }else{
      err.hidden = false;
      err.textContent = 'Identifiants incorrects. Utilisez admin/admin';
    }
  });
}

function adminLayout(activePath, innerHtml){
  const items = [
    { icon:'layout-dashboard', label:'Dashboard', path:'#/admin' },
    { icon:'package', label:'Produits', path:'#/admin/products' },
    { icon:'tag', label:'Catégories', path:'#/admin/categories' },
    { icon:'truck', label:'Fournisseurs', path:'#/admin/suppliers' },
    { icon:'shopping-cart', label:'Commandes', path:'#/admin/orders' },
    { icon:'users', label:'Clients', path:'#/admin/customers' },
    { icon:'settings', label:'Paramètres', path:'#/admin/settings' },
  ];

  return `
    <div class="admin-wrap">
      <aside class="sidebar">
        <div class="sidebar-head">
          <div class="logo gradient-primary"><i data-lucide="store"></i></div>
          <div class="sidebar-title">MyManager</div>
        </div>

        <nav class="sidebar-nav">
          ${items.map(it=>`
            <a class="nav-item ${it.path===activePath?'active':''}" href="${it.path}">
              <i data-lucide="${it.icon}"></i>
              <span>${it.label}</span>
            </a>
          `).join('')}
        </nav>

        <div class="sidebar-foot">
          <a class="nav-item" href="#/">
            <i data-lucide="store"></i>
            <span>Voir la boutique</span>
          </a>
          <button class="nav-item danger" id="logoutBtn" type="button">
            <i data-lucide="log-out"></i>
            <span>Déconnexion</span>
          </button>
          <button class="btn btn-outline" id="adminThemeBtn" type="button">Mode sombre</button>
        </div>
      </aside>

      <main class="admin-main">${innerHtml}</main>
    </div>
  `;
}

function requireAuthOrRedirect(){
  if(!isAuthenticated){
    navigate('#/admin/login');
    return false;
  }
  return true;
}

function renderAdminDashboard(){
  if(!requireAuthOrRedirect()) return;

  const statsOrders = getOrderStats();

  // On reprend l'esprit du dashboard React:
  const statCards = [
    {
      title: 'Revenus Total',
      value: moneyEUR(statsOrders.revenue),
      change: '+20.1%',
      isPositive: true,
      icon: 'dollar-sign',
      grad: 'grad-green'
    },
    {
      title: 'Commandes',
      value: String(statsOrders.total),
      change: '+12.5%',
      isPositive: true,
      icon: 'shopping-cart',
      grad: 'grad-blue'
    },
    {
      title: 'Produits',
      value: String(products.length),
      change: '+3',
      isPositive: true,
      icon: 'package',
      grad: 'grad-purple'
    },
    {
      title: 'Visiteurs',
      value: '12,543',
      change: '-2.3%',
      isPositive: false,
      icon: 'eye',
      grad: 'grad-orange'
    },
  ];

  // Recent orders : on prend les 4 dernières commandes de TON dataset
  const recent = orders
    .slice()
    .sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4)
    .map(o => {
      const statusLabel =
        o.status === 'delivered' ? 'Livré' :
        o.status === 'processing' ? 'En cours' : 'En attente';

      const tagCls =
        statusLabel === 'Livré' ? 'ok' :
        statusLabel === 'En cours' ? 'warn' : 'muted';

      return { id: o.id, customer: o.customer.name, total: o.total, status: statusLabel, tagCls };
    });

  app.innerHTML = adminLayout('#/admin', `
    <div class="dash-wrap">
      <div class="dash-head">
        <div>
          <h1>Dashboard</h1>
          <p>Bienvenue dans votre panneau d'administration</p>
        </div>
      </div>

      <!-- Stats -->
      <div class="dash-stats">
        ${statCards.map(s => `
          <div class="stat-card">
            <div class="stat-row">
              <div>
                <div class="stat-title">${escapeHtml(s.title)}</div>
                <div class="stat-value">${escapeHtml(s.value)}</div>

                <div class="stat-change ${s.isPositive ? 'pos' : 'neg'}">
                  <i data-lucide="${s.isPositive ? 'arrow-up-right' : 'arrow-down-right'}" style="width:16px;height:16px"></i>
                  ${escapeHtml(s.change)}
                </div>
              </div>

              <div class="stat-icon ${s.grad}">
                <i data-lucide="${s.icon}"></i>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Charts row -->
      <div class="dash-grid-3">
        <div class="chart-card">
          <div class="chart-head">Ventes Mensuelles</div>
          <div class="chart-body">
            <canvas class="chart-canvas" id="salesAreaCanvas"></canvas>
          </div>
        </div>

        <div class="chart-card">
          <div class="chart-head">Ventes par Catégorie</div>
          <div class="chart-body">
            <canvas class="chart-canvas" id="categoryPieCanvas"></canvas>
          </div>
        </div>
      </div>

      <!-- Orders chart + recent list -->
      <div class="dash-grid-2">
        <div class="chart-card">
          <div class="chart-head">Commandes par Mois</div>
          <div class="chart-body">
            <canvas class="chart-canvas sm" id="ordersBarCanvas"></canvas>
          </div>
        </div>

        <div class="chart-card">
          <div class="chart-head">Commandes Récentes</div>
          <div class="chart-body">
            <div class="orders-list">
              ${recent.map(o => `
                <div class="order-pill">
                  <div class="left">
                    <div class="id">${escapeHtml(o.id)}</div>
                    <div class="customer">${escapeHtml(o.customer)}</div>
                  </div>
                  <div class="right">
                    <div class="total">${moneyEUR(o.total)}</div>
                    <span class="tag ${o.tagCls}">${escapeHtml(o.status)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `);

  bindAdminCommon();
  refreshIcons();

  // Draw charts after DOM is in place
  // Draw charts after DOM is REALLY in place
requestAnimationFrame(() => initDashboardCharts());

}


/* =========================
   ✅ Admin Products (inchangé)
========================= */
function categoryLabel(cat){
  const found = managedCategories.find(c => c && c.slug === cat);
  if(found) return found.name || found.slug || cat;

  // fallback (anciennes catégories)
  if(cat === 'electronics') return 'Électronique';
  if(cat === 'jewelry') return 'Bijoux';
  if(cat === 'clothing') return 'Vêtements';
  return cat;
}
function getAdminFilteredSortedProducts(){
  const q = adminProductsState.q.trim().toLowerCase();
  const cat = adminProductsState.category;

  let list = products.slice();

  if(cat !== 'all'){
    list = list.filter(p => p.category === cat);
  }

  if(q){
    list = list.filter(p => {
      const hay = `${p.name} ${p.description} ${categoryLabel(p.category)}`.toLowerCase();
      return hay.includes(q);
    });
  }

  const { sortKey, sortDir } = adminProductsState;
  list.sort((a,b)=>{
    let va, vb;
    if(sortKey === 'price'){ va = a.price; vb = b.price; }
    else if(sortKey === 'stock'){ va = a.stock; vb = b.stock; }
    else { va = String(a.name).toLowerCase(); vb = String(b.name).toLowerCase(); }

    if(va < vb) return (sortDir === 'asc') ? -1 : 1;
    if(va > vb) return (sortDir === 'asc') ? 1 : -1;
    return 0;
  });

  return list;
}
function setSort(key){
  if(adminProductsState.sortKey === key){
    adminProductsState.sortDir = (adminProductsState.sortDir === 'asc') ? 'desc' : 'asc';
  }else{
    adminProductsState.sortKey = key;
    adminProductsState.sortDir = 'asc';
  }
  adminProductsState.page = 1;
  renderAdminProductsTable();
}
function sortIndicator(key){
  if(adminProductsState.sortKey !== key) return '↕';
  return adminProductsState.sortDir === 'asc' ? '↑' : '↓';
}

function renderAdminProducts(){
  if(!requireAuthOrRedirect()) return;

  const total = products.length;

  app.innerHTML = adminLayout('#/admin/products', `
    <div class="admin-card">
      <div class="admin-products-head">
        <div>
          <h2>Produits</h2>
          <div class="admin-products-sub">${total} produits au total</div>
        </div>

        <button class="btn btn-gradient" id="addProductBtn" type="button">
          <i data-lucide="plus" style="width:16px;height:16px;margin-right:8px"></i>
          Ajouter un produit
        </button>
      </div>

      <div class="admin-products-toolbar">
        <div class="searchbar">
          <i data-lucide="search" style="width:18px;height:18px"></i>
          <input id="prodSearch" placeholder="Rechercher un produit..." value="${escapeHtml(adminProductsState.q)}" />
        </div>

        <div class="select-pill">
          <i data-lucide="filter" style="width:18px;height:18px"></i>
          <select id="prodCategory">
            <option value="all">Toutes les catégories</option>
            ${managedCategories.map(c => `<option value="${escapeHtml(c.slug)}">${escapeHtml(c.name || c.slug)}</option>`).join('')}
          </select>
        </div>

        <div class="products-actions-right">
          <button class="btn btn-outline" id="exportCsvBtn" type="button">
            <i data-lucide="download" style="width:16px;height:16px;margin-right:8px"></i>
            Export CSV
          </button>
        </div>
      </div>

      <div id="adminProductsTableWrap"></div>
    </div>
  `);

  const catSel = document.getElementById('prodCategory');
  if(catSel) catSel.value = adminProductsState.category;

  bindAdminCommon();
  bindAdminProductsUI();
  refreshIcons();
  renderAdminProductsTable();
}

function renderAdminProductsTable() {
  const wrap = document.getElementById('adminProductsTableWrap');
  if(!wrap) return;

  const list = getAdminFilteredSortedProducts();
  const total = list.length;

  const pageSize = ADMIN_PRODUCTS_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  adminProductsState.page = Math.min(Math.max(1, adminProductsState.page), totalPages);

  const startIdx = (adminProductsState.page - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, total);
  const pageItems = list.slice(startIdx, endIdx);

  wrap.innerHTML = `
    <table class="table table-products">
      <thead>
        <tr>
          <th style="width:72px">Image</th>
          <th class="sortable" data-sort="name">
            <span class="th-flex">Nom <span class="sort-ind">${sortIndicator('name')}</span></span>
          </th>
          <th>Catégorie</th>
          <th class="sortable" data-sort="price">
            <span class="th-flex">Prix <span class="sort-ind">${sortIndicator('price')}</span></span>
          </th>
          <th class="sortable" data-sort="stock">
            <span class="th-flex">Stock <span class="sort-ind">${sortIndicator('stock')}</span></span>
          </th>
          <th>Note</th>
          <th style="width:160px">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${pageItems.map(p => {
          const stockCls = p.stock < 10 ? 'stock-low' : 'stock-ok';
          const badgeCls = `badge-cat ${p.category}`;
          return `
            <tr>
              <td>
                <img class="prod-thumb" src="${p.image}" alt="${escapeHtml(p.name)}" />
              </td>
              <td>
                <div class="prod-cell">
                  <div class="prod-meta">
                    <div class="prod-name">${escapeHtml(p.name)}</div>
                    <div class="prod-desc">${escapeHtml(p.description)}</div>
                  </div>
                </div>
              </td>
              <td><span class="badge ${badgeCls}">${escapeHtml(categoryLabel(p.category))}</span></td>
              <td><b>${moneyEUR(p.price)}</b></td>
              <td><span class="${stockCls}">${p.stock}</span></td>
              <td>
                <div class="rating-cell">
                  <svg class="star" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                  <span>${Number(p.rating).toFixed(1)}</span>
                </div>
              </td>
              <td>
                <div class="row-actions">
                  <button class="act-btn" data-view="${p.id}" type="button" title="Lire">
                    <i data-lucide="eye"></i>
                  </button>
                  <button class="act-btn" data-edit="${p.id}" type="button" title="Modifier">
                    <i data-lucide="pencil"></i>
                  </button>
                  <button class="act-btn danger" data-del="${p.id}" type="button" title="Supprimer">
                    <i data-lucide="trash-2"></i>
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>

    <div class="pager">
      <div class="pager-left">Affichage de ${total === 0 ? 0 : (startIdx + 1)} à ${endIdx} sur ${total} produits</div>
      <div class="pager-right">
        <button class="page-btn" id="prevPageBtn" type="button" ${adminProductsState.page <= 1 ? 'disabled' : ''}>
          <i data-lucide="chevron-left"></i>
        </button>
        ${Array.from({length: totalPages}).map((_,i)=>{
          const n = i + 1;
          return `<button class="page-btn ${n===adminProductsState.page?'active':''}" data-page="${n}" type="button">${n}</button>`;
        }).join('')}
        <button class="page-btn" id="nextPageBtn" type="button" ${adminProductsState.page >= totalPages ? 'disabled' : ''}>
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </div>
  `;
  // --- Ecouteurs d'événements ---

  // Tri et Pagination
  wrap.querySelectorAll('th.sortable[data-sort]').forEach(th=> th.addEventListener('click', ()=>setSort(th.dataset.sort)));
  wrap.querySelector('#prevPageBtn')?.addEventListener('click', ()=>{ adminProductsState.page--; renderAdminProductsTable(); });
  wrap.querySelector('#nextPageBtn')?.addEventListener('click', ()=>{ adminProductsState.page++; renderAdminProductsTable(); });
  wrap.querySelectorAll('[data-page]').forEach(btn=> btn.addEventListener('click', ()=>{
    adminProductsState.page = Number(btn.dataset.page);
    renderAdminProductsTable();
  }));

  // ACTION : LIRE (L'oeil)
  wrap.querySelectorAll('[data-view]').forEach(b => {
    b.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-view');
      const p = products.find(x => x.id === id);
      if (!p) return;
      const content = `
        <div style="display:flex; flex-direction:column; gap:15px; text-align:center;">
          <img src="${p.image}" style="width:120px; margin:0 auto; border-radius:12px; border: 1px solid #ccc;">
          <div style="text-align:left;">
            <h3>${escapeHtml(p.name)}</h3>
            <p style="margin-top:8px; opacity:0.8;">${escapeHtml(p.description)}</p>
            <hr style="margin:12px 0; opacity:0.2;">
            <p><strong>Prix :</strong> ${moneyEUR(p.price)}</p>
            <p><strong>Stock :</strong> ${p.stock} unités</p>
            <p><strong>Catégorie :</strong> ${categoryLabel(p.category)}</p>
          </div>
        </div>`;
      openAdminModal("Détails du Produit", content);
    });
  });

  // ACTION : MODIFIER (Le crayon)
  wrap.querySelectorAll('[data-edit]').forEach(b => {
    b.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-edit');
      const p = products.find(x => x.id === id);
      if (!p) return;
      const content = `
        <form class="admin-form" id="editProductForm">
          <div style="margin-bottom:12px">
            <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Nom du produit</label>
            <input type="text" id="editName" value="${escapeHtml(p.name)}" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px">
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Prix (€)</label>
              <input type="number" id="editPrice" value="${p.price}" step="0.01" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
            </div>
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Stock</label>
              <input type="number" id="editStock" value="${p.stock}" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
            </div>
          </div>
          <button type="submit" class="btn btn-gradient w-full">Enregistrer les modifications</button>
        </form>`;
      openAdminModal("Modifier le Produit", content);

      document.getElementById('editProductForm').addEventListener('submit', (ev) => {
        ev.preventDefault();
        p.name = document.getElementById('editName').value;
        p.price = parseFloat(document.getElementById('editPrice').value);
        p.stock = parseInt(document.getElementById('editStock').value);
        
        // Persistance si nécessaire
        const cpIdx = customProducts.findIndex(x => x.id === id);
        if(cpIdx !== -1) { customProducts[cpIdx] = {...p}; persistCustomProducts(); }

        closeAdminModal();
        renderAdminProductsTable();
        toast("Produit mis à jour ✔");
      });
    });
  });

  // ACTION : SUPPRIMER (La poubelle)
  wrap.querySelectorAll('[data-del]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-del');
      const idx = products.findIndex(x=>x.id===id);
      if(idx === -1) return;
      if(confirm(`Supprimer "${products[idx].name}" ?`)){
        products.splice(idx, 1);
        const cpIdx = customProducts.findIndex(p => p.id === id);
        if(cpIdx !== -1){ customProducts.splice(cpIdx, 1); persistCustomProducts(); }
        renderAdminProductsTable();
        toast('Produit supprimé ✔');
      }
    });
  });

  refreshIcons();
}

function bindAdminProductsUI(){
  document.getElementById('prodSearch')?.addEventListener('input', (e)=>{
    adminProductsState.q = String(e.target.value || '');
    adminProductsState.page = 1;
    renderAdminProductsTable();
  });

  document.getElementById('prodCategory')?.addEventListener('change', (e)=>{
    adminProductsState.category = String(e.target.value || 'all');
    adminProductsState.page = 1;
    renderAdminProductsTable();
  });

  document.getElementById('exportCsvBtn')?.addEventListener('click', ()=>{
    exportProductsCsv();
  });

  document.getElementById('addProductBtn')?.addEventListener('click', ()=>{ openProductModal(); });
}

function exportProductsCsv(){
  const list = getAdminFilteredSortedProducts();
  const header = ['id','name','description','category','price','stock','rating','reviews','featured','image'];
  const lines = [header.join(',')];

  for(const p of list){
    const row = [
      p.id,
      csvSafe(p.name),
      csvSafe(p.description),
      p.category,
      String(p.price),
      String(p.stock),
      String(p.rating),
      String(p.reviews ?? 0),
      String(!!p.featured),
      csvSafe(p.image)
    ];
    lines.push(row.join(','));
  }

  const blob = new Blob([lines.join('\n')], { type:'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'products.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  toast('Export CSV ✔');
}
function csvSafe(v){
  const s = String(v ?? '');
  const escaped = s.replaceAll('"','""');
  return `"${escaped}"`;
}

/* =========================
   ✅ Admin Orders (comme images)
========================= */
function getAdminFilteredOrders(){
  const q = adminOrdersState.q.trim().toLowerCase();
  const st = adminOrdersState.status;
  const df = adminOrdersState.dateFrom ? new Date(`${adminOrdersState.dateFrom}T00:00:00`) : null;
  const dt = adminOrdersState.dateTo ? new Date(`${adminOrdersState.dateTo}T23:59:59`) : null;

  let list = orders
    .slice()
    .sort((a,b)=> new Date(b.createdAt) - new Date(a.createdAt));

  if(st !== 'all'){
    list = list.filter(o => o.status === st);
  }

  if(df){
    list = list.filter(o => new Date(o.createdAt) >= df);
  }
  if(dt){
    list = list.filter(o => new Date(o.createdAt) <= dt);
  }

  if(q){
    list = list.filter(o => {
      const hay = `${o.id} ${o.customer.name} ${o.customer.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  return list;
}

function renderAdminOrders() {
  if(!requireAuthOrRedirect()) return;

  const total = orders.length;

  app.innerHTML = adminLayout('#/admin/orders', `
    <div class="admin-card">
      <div class="admin-products-head">
        <div>
          <h2>Commandes</h2>
          <div class="admin-products-sub">${total} commandes au total</div>
        </div>

        <button class="btn btn-gradient" id="addOrderBtn" type="button">
          <i data-lucide="plus" style="width:16px;height:16px;margin-right:8px"></i>
          Ajouter une commande
        </button>
      </div>
      
      <div class="admin-products-toolbar">
        <div class="searchbar">
          <i data-lucide="search" style="width:18px;height:18px"></i>
          <input id="orderSearch" placeholder="Rechercher une commande ou un client..." value="${escapeHtml(adminOrdersState.q || '')}" />
        </div>
      </div>

      <div id="adminOrdersTableWrap"></div>
    </div>
  `);

  // Listener pour le bouton ajouter
  document.getElementById('addOrderBtn')?.addEventListener('click', () => openAddOrderForm());
  
  // Listener pour la recherche
  document.getElementById('orderSearch')?.addEventListener('input', (e) => {
    adminOrdersState.q = e.target.value;
    renderAdminOrdersTable();
  });

  bindAdminCommon();
  renderAdminOrdersTable();
}

function renderAdminOrdersTable() {
  const wrap = document.getElementById('adminOrdersTableWrap');
  if(!wrap) return;

  const list = getAdminFilteredOrders(); 
  const total = list.length;
  const pageSize = ADMIN_ORDERS_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  
  const startIdx = (adminOrdersState.page - 1) * pageSize;
  const pageItems = list.slice(startIdx, startIdx + pageSize);

  wrap.innerHTML = `
    <table class="table table-orders">
      <thead>
        <tr>
          <th>Commande</th>
          <th>Client</th>
          <th>Total</th>
          <th>Statut</th>
          <th style="text-align:right">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${pageItems.map(o => `
          <tr>
            <td><b>${escapeHtml(o.id)}</b></td>
            <td>
              <div style="display:flex; flex-direction:column">
                <span>${escapeHtml(o.customer.name)}</span>
                <small style="opacity:0.6; font-size:11px">${escapeHtml(o.customer.email)}</small>
              </div>
            </td>
            <td><b>${moneyEUR(o.total)}</b></td>
            <td><span class="badge badge-status ${o.status}">${o.status}</span></td>
            <td>
              <div class="row-actions" style="justify-content:flex-end">
                <button class="act-btn" data-order-view="${o.id}" title="Voir les détails">
                  <i data-lucide="eye"></i>
                </button>
                
                <button class="act-btn" data-order-edit="${o.id}" title="Modifier">
                  <i data-lucide="pencil"></i>
                </button>
                
                <button class="act-btn danger" data-order-del="${o.id}" title="Supprimer">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  // --- ACTION : VOIR (L'OEIL) ---
  wrap.querySelectorAll('[data-order-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.orderView;
      const o = orders.find(x => x.id === id);
      if (!o) return;

      const itemsHtml = o.items.map(item => `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; padding:8px; background:rgba(0,0,0,0.03); border-radius:8px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${item.product.image}" width="35" height="35" style="border-radius:4px; object-fit:cover;">
            <span style="font-size:13px; font-weight:600;">${escapeHtml(item.product.name)}</span>
          </div>
          <div style="font-size:13px;">${item.quantity} x ${moneyEUR(item.product.price)}</div>
        </div>
      `).join('');

      const content = `
        <div style="text-align:left;">
          <div style="margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #eee;">
            <p><strong>Client :</strong> ${escapeHtml(o.customer.name)}</p>
            <p><strong>Email :</strong> ${escapeHtml(o.customer.email)}</p>
            <p><strong>Date :</strong> ${new Date(o.createdAt).toLocaleString()}</p>
          </div>
          <h4 style="margin-bottom:10px;">Articles commandés :</h4>
          <div style="max-height:200px; overflow-y:auto;">${itemsHtml}</div>
          <div style="margin-top:15px; padding-top:10px; border-top:2px solid #000; text-align:right;">
            <span style="font-size:1.2em; font-weight:bold;">Total : ${moneyEUR(o.total)}</span>
          </div>
        </div>
      `;
      openAdminModal(`Détails Commande ${o.id}`, content);
    });
  });

  // --- ACTION : MODIFIER (LE CRAYON) ---
  wrap.querySelectorAll('[data-order-edit]').forEach(btn => {
    btn.addEventListener('click', () => openEditOrderForm(btn.dataset.orderEdit));
  });

  // --- ACTION : SUPPRIMER (LA POUBELLE) ---
  wrap.querySelectorAll('[data-order-del]').forEach(btn => {
    btn.addEventListener('click', () => deleteOrder(btn.dataset.orderDel));
  });

  refreshIcons();
}

function bindAdminOrdersUI(){
  document.getElementById('ordersSearch')?.addEventListener('input', (e)=>{
    adminOrdersState.q = String(e.target.value || '');
    adminOrdersState.page = 1;
    renderAdminOrdersTable();
  });

  document.getElementById('ordersStatus')?.addEventListener('change', (e)=>{
    adminOrdersState.status = String(e.target.value || 'all');
    adminOrdersState.page = 1;
    renderAdminOrdersTable();
  });

  document.getElementById('ordersDateFrom')?.addEventListener('change', (e)=>{
    adminOrdersState.dateFrom = String(e.target.value || '');
    adminOrdersState.page = 1;
    renderAdminOrdersTable();
  });

  document.getElementById('ordersDateTo')?.addEventListener('change', (e)=>{
    adminOrdersState.dateTo = String(e.target.value || '');
    adminOrdersState.page = 1;
    renderAdminOrdersTable();
  });

  document.getElementById('exportOrdersCsvBtn')?.addEventListener('click', exportOrdersCsv);
}

function exportOrdersCsv(){
  const list = getAdminFilteredOrders();
  const header = ['id','customer_name','customer_email','created_at','total','status','items_count'];
  const lines = [header.join(',')];

  for(const o of list){
    const dt = new Date(o.createdAt).toISOString();
    lines.push([
      o.id,
      csvSafe(o.customer.name),
      csvSafe(o.customer.email),
      dt,
      String(o.total),
      o.status,
      String(o.items.length)
    ].join(','));
  }

  const blob = new Blob([lines.join('\n')], { type:'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'orders.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  toast('Export CSV ✔');
}

/* =========================
   ✅ Admin Customers (refait pour matcher screenshot)
========================= */
function getAdminFilteredCustomers(){
  const q = adminCustomersState.q.trim().toLowerCase();
  const st = adminCustomersState.status;

  let list = customers.slice();

  if(st !== 'all'){
    list = list.filter(c => c.status === st);
  }

  if(q){
    list = list.filter(c => {
      const full = `${c.firstName} ${c.lastName}`.toLowerCase();
      const hay = `${full} ${c.email}`.toLowerCase();
      return hay.includes(q);
    });
  }

  // (Optionnel) Tri stable par prénom/nom comme dans une liste admin classique
  list.sort((a,b)=>{
    const aa = `${a.firstName} ${a.lastName}`.toLowerCase();
    const bb = `${b.firstName} ${b.lastName}`.toLowerCase();
    return aa.localeCompare(bb);
  });

  return list;
}

function customerInitials(c){
  const a = (c.firstName || 'A')[0] || 'A';
  const b = (c.lastName || 'U')[0] || 'U';
  return `${a}${b}`.toUpperCase();
}

function renderAdminCustomers(){
  if(!requireAuthOrRedirect()) return;

  app.innerHTML = adminLayout('#/admin/customers', `
    <div class="admin-card">
      <div class="admin-customers-head">
        <div>
          <h2>Clients</h2>
          <div class="admin-customers-sub">Gérez vos clients et consultez leur historique</div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end">
          <button class="btn btn-gradient" id="addCustomerBtn" type="button">
            <i data-lucide="plus" style="width:16px;height:16px;margin-right:8px"></i>
            Ajouter un client
          </button>

          <button class="btn btn-outline" id="exportCustomersCsvBtn" type="button">
            <i data-lucide="download" style="width:16px;height:16px;margin-right:8px"></i>
            Exporter CSV
          </button>
        </div>
      </div>

      <div class="customers-toolbar">
        <div class="searchbar" style="min-width:0">
          <i data-lucide="search" style="width:18px;height:18px"></i>
          <input id="customersSearch" placeholder="Rechercher par nom ou email..." value="${escapeHtml(adminCustomersState.q)}" />
        </div>

        <div class="select-pill" style="justify-content:space-between;min-width:220px">
          <span style="display:flex;align-items:center;gap:10px;opacity:.9;font-weight:900">
            <i data-lucide="filter" style="width:18px;height:18px"></i>
            <span>Tous les statuts</span>
          </span>
          <select id="customersStatus" style="border:none;outline:none;background:transparent;font-weight:900;cursor:pointer">
            <option value="all">Tous les statuts</option>
            <option value="active">Actif</option>
            <option value="inactive">Inactif</option>
          </select>
        </div>
      </div>

      <div id="adminCustomersTableWrap"></div>
    </div>
  `);

  const stSel = document.getElementById('customersStatus');
  if(stSel) stSel.value = adminCustomersState.status;

  bindAdminCommon();
  bindAdminCustomersUI();
  refreshIcons();
  renderAdminCustomersTable();
}

function renderAdminCustomersTable(){
  const wrap = document.getElementById('adminCustomersTableWrap');
  if(!wrap) return;

  const list = getAdminFilteredCustomers();
  const total = list.length;

  const pageSize = ADMIN_CUSTOMERS_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  adminCustomersState.page = Math.min(Math.max(1, adminCustomersState.page), totalPages);

  const startIdx = (adminCustomersState.page - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, total);
  const pageItems = list.slice(startIdx, endIdx);

  wrap.innerHTML = `
    <div class="customers-table-wrap">
      <table class="table table-customers">
        <thead>
          <tr>
            <th>Client</th>
            <th>Email</th>
            <th>Commandes</th>
            <th>Total</th>
            <th>Statut</th>
            <th style="text-align:right">Actions</th>
          </tr>
        </thead>
        <tbody>
          ${pageItems.map(c=>{
            const full = `${c.firstName} ${c.lastName}`;
            const stCls = (c.status === 'active') ? 'badge-status badge-active' : 'badge-status badge-inactive';
            const stLbl = (c.status === 'active') ? 'Actif' : 'Inactif';
            return `
              <tr>
                <td>
                  <div class="customer-cell">
                    <div class="c-avatar">${escapeHtml(customerInitials(c))}</div>
                    <div class="c-name">${escapeHtml(full)}</div>
                  </div>
                </td>
                <td style="opacity:.75;font-weight:800">${escapeHtml(c.email)}</td>
                <td><span class="badge" style="background:color-mix(in oklab, hsl(var(--muted)) 70%, transparent);border:none;font-weight:900">${Number(c.totalOrders||0)}</span></td>
                <td><b>${moneyEUR(c.totalSpent)}</b></td>
                <td><span class="badge ${stCls}">${stLbl}</span></td>
                <td>
                  <div class="row-actions" style="justify-content:flex-end">
                    <button class="act-btn" data-customer-view="${escapeHtml(c.id)}" type="button" title="Voir la fiche">
                      <i data-lucide="eye"></i>
                    </button>
                    
                    <button class="act-btn" data-customer-edit="${escapeHtml(c.id)}" type="button" title="Modifier le client">
                      <i data-lucide="pencil"></i>
                    </button>

                    <button class="act-btn danger" data-customer-del="${escapeHtml(c.id)}" type="button" title="Supprimer">
                      <i data-lucide="trash-2"></i>
                    </button>
                  </div>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>

    <div class="pager">
      <div class="pager-left">Affichage de ${total === 0 ? 0 : (startIdx + 1)} à ${endIdx} sur ${total} clients</div>
      <div class="pager-right">
        <button class="page-btn" id="prevCustomersPageBtn" type="button" ${adminCustomersState.page <= 1 ? 'disabled' : ''}>
          <i data-lucide="chevron-left"></i>
        </button>
        <button class="page-btn" id="nextCustomersPageBtn" type="button" ${adminCustomersState.page >= totalPages ? 'disabled' : ''}>
          <i data-lucide="chevron-right"></i>
        </button>
      </div>
    </div>
  `;

  // --- EVENEMENTS ---

  // Pagination
  wrap.querySelector('#prevCustomersPageBtn')?.addEventListener('click', ()=>{
    adminCustomersState.page = Math.max(1, adminCustomersState.page - 1);
    renderAdminCustomersTable();
  });
  wrap.querySelector('#nextCustomersPageBtn')?.addEventListener('click', ()=>{
    adminCustomersState.page = Math.min(totalPages, adminCustomersState.page + 1);
    renderAdminCustomersTable();
  });

  // ACTION : VOIR (Oeil)
  wrap.querySelectorAll('[data-customer-view]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-customer-view');
      const c = customers.find(x=>x.id===id);
      if(!c) return;

      const content = `
        <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px;">
          <div style="width:60px; height:60px; background:hsl(var(--primary)); color:white; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:24px; font-weight:bold;">
            ${customerInitials(c)}
          </div>
          <div>
            <h3 style="margin:0">${escapeHtml(c.firstName)} ${escapeHtml(c.lastName)}</h3>
            <p style="margin:0; opacity:0.7;">Client depuis : ${c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Non définie'}</p>
          </div>
        </div>
        <div style="background:hsl(var(--muted)/0.3); padding:15px; border-radius:12px;">
          <p><strong>Email :</strong> ${escapeHtml(c.email)}</p>
          <p><strong>Statut du compte :</strong> ${c.status === 'active' ? 'Actif' : 'Inactif'}</p>
          <hr style="margin:10px 0; opacity:0.1;">
          <p><strong>Nombre de commandes :</strong> ${c.totalOrders || 0}</p>
          <p><strong>Total dépensé :</strong> ${moneyEUR(c.totalSpent)}</p>
        </div>
      `;
      openAdminModal("Fiche Client", content);
    });
  });

  // ACTION : MODIFIER (Crayon)
  wrap.querySelectorAll('[data-customer-edit]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.getAttribute('data-customer-edit');
      const c = customers.find(x => x.id === id);
      if(!c) return;

      const content = `
        <form class="admin-form" id="editCustomerForm">
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:15px;">
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Prénom</label>
              <input type="text" id="editCustFirst" value="${escapeHtml(c.firstName)}" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
            </div>
            <div>
              <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Nom</label>
              <input type="text" id="editCustLast" value="${escapeHtml(c.lastName)}" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
            </div>
          </div>
          <div style="margin-bottom:15px;">
            <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Email</label>
            <input type="email" id="editCustEmail" value="${escapeHtml(c.email)}" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;" required>
          </div>
          <div style="margin-bottom:15px;">
            <label style="display:block; font-size:12px; font-weight:bold; margin-bottom:4px;">Statut</label>
            <select id="editCustStatus" style="width:100%; padding:10px; border-radius:8px; border:1px solid #ccc;">
              <option value="active" ${c.status==='active'?'selected':''}>Actif</option>
              <option value="inactive" ${c.status==='inactive'?'selected':''}>Inactif</option>
            </select>
          </div>
          <button type="submit" class="btn btn-gradient w-full">Enregistrer les modifications</button>
        </form>
      `;

      openAdminModal("Modifier le Client", content);

      document.getElementById('editCustomerForm').addEventListener('submit', (ev) => {
        ev.preventDefault();
        c.firstName = document.getElementById('editCustFirst').value;
        c.lastName = document.getElementById('editCustLast').value;
        c.email = document.getElementById('editCustEmail').value;
        c.status = document.getElementById('editCustStatus').value;

        if(typeof persistCustomCustomers === 'function') persistCustomCustomers();

        closeAdminModal();
        renderAdminCustomersTable();
        toast("Informations client mises à jour ✔");
      });
    });
  });
  // ACTION : SUPPRIMER (Poubelle)
  wrap.querySelectorAll('[data-customer-del]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-customer-del');
      const idx = customers.findIndex(x=>x.id===id);
      if(idx === -1) return;

      const fullName = `${customers[idx].firstName} ${customers[idx].lastName}`;
      if(confirm(`Voulez-vous vraiment supprimer le client "${fullName}" ?\nCette action est irréversible.`)){
        customers.splice(idx, 1);
        if(typeof persistCustomCustomers === 'function') persistCustomCustomers();
        toast('Client supprimé avec succès ✔');
        renderAdminCustomersTable();
      }
    });
  });

  refreshIcons();
}

function bindAdminCustomersUI(){
  document.getElementById('customersSearch')?.addEventListener('input', (e)=>{
    adminCustomersState.q = String(e.target.value || '');
    adminCustomersState.page = 1;
    renderAdminCustomersTable();
  });

  document.getElementById('customersStatus')?.addEventListener('change', (e)=>{
    adminCustomersState.status = String(e.target.value || 'all');
    adminCustomersState.page = 1;
    renderAdminCustomersTable();
  });

  document.getElementById('exportCustomersCsvBtn')?.addEventListener('click', exportCustomersCsv);
  document.getElementById('addCustomerBtn')?.addEventListener('click', openCustomerModal);
}

function exportCustomersCsv(){
  const list = getAdminFilteredCustomers();
  const header = ['id','first_name','last_name','email','phone','address','city','total_orders','total_spent','status'];
  const lines = [header.join(',')];

  for(const c of list){
    lines.push([
      c.id,
      csvSafe(c.firstName),
      csvSafe(c.lastName),
      csvSafe(c.email),
      csvSafe(c.phone || ''),
      csvSafe(c.address || ''),
      csvSafe(c.city || ''),
      String(c.totalOrders ?? 0),
      String(c.totalSpent ?? 0),
      c.status
    ].join(','));
  }

  const blob = new Blob([lines.join('\n')], { type:'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'customers.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  toast('Export CSV ✔');
}

/* =========================
   Admin Settings (inchangé)
========================= */
function renderSwitchRow(key, title, desc, scope = 'notifications'){
  const obj = settings[scope];
  const checked = !!obj[key];
  return `
    <div class="settings-row">
      <div class="meta">
        <p>${escapeHtml(title)}</p>
        <small>${escapeHtml(desc)}</small>
      </div>
      <label class="switch">
        <input type="checkbox" data-scope="${scope}" data-key="${key}" ${checked ? 'checked' : ''} />
        <span class="slider"></span>
      </label>
    </div>
  `;
}

function renderAdminSettings(){
  if(!requireAuthOrRedirect()) return;

  const p = settings.profile;
  const initials = `${(p.firstName || 'A')[0]}${(p.lastName || 'U')[0]}`.toUpperCase();

  app.innerHTML = adminLayout('#/admin/settings', `
    <div class="admin-card card-soft">
      <div class="admin-page-head">
        <h2>Paramètres</h2>
        <p>Gérez votre profil et les préférences de votre boutique</p>
      </div>

      <div class="tabs" id="settingsTabs">
        <div class="tabs-list">
          <button class="tab-trigger active" type="button" data-tab="profile">
            <i data-lucide="user" style="width:16px;height:16px"></i> Profil
          </button>
          <button class="tab-trigger" type="button" data-tab="notifications">
            <i data-lucide="bell" style="width:16px;height:16px"></i> Notifications
          </button>
          <button class="tab-trigger" type="button" data-tab="shop">
            <i data-lucide="store" style="width:16px;height:16px"></i> Boutique
          </button>
        </div>

        <div class="tab-content active" id="tab-profile">
          <div class="admin-card card-soft">
            <h3 style="margin-bottom:6px">Informations du profil</h3>
            <p style="opacity:.75;margin-bottom:12px">Mettez à jour vos informations personnelles</p>

            <div class="avatar-row">
              <div class="avatar">
                <div class="initials" id="profileInitials">${initials}</div>
                <button class="btn btn-outline btn-icon avatar-btn" id="avatarBtn" type="button" aria-label="Changer l'avatar">
                  <i data-lucide="camera" style="width:16px;height:16px"></i>
                </button>
              </div>
              <div>
                <div style="font-weight:900" id="profileFullName">${escapeHtml(p.firstName)} ${escapeHtml(p.lastName)}</div>
                <div style="opacity:.7">Administrateur</div>
              </div>
            </div>

            <div class="sep"></div>

            <div class="form-grid-2">
              <div>
                <div class="label">Prénom</div>
                <input class="input" id="profileFirstName" value="${escapeHtml(p.firstName)}" />
              </div>
              <div>
                <div class="label">Nom</div>
                <input class="input" id="profileLastName" value="${escapeHtml(p.lastName)}" />
              </div>
              <div>
                <div class="label" style="display:flex;align-items:center;gap:8px">
                  <i data-lucide="mail" style="width:16px;height:16px"></i> Email
                </div>
                <input class="input" id="profileEmail" type="email" value="${escapeHtml(p.email)}" />
              </div>
              <div>
                <div class="label" style="display:flex;align-items:center;gap:8px">
                  <i data-lucide="phone" style="width:16px;height:16px"></i> Téléphone
                </div>
                <input class="input" id="profilePhone" value="${escapeHtml(p.phone)}" />
              </div>
            </div>

            <div style="display:flex;justify-content:flex-end;margin-top:14px">
              <button class="btn btn-gradient" id="saveProfileBtn" type="button">
                <i data-lucide="save" style="width:16px;height:16px;margin-right:8px"></i>
                Enregistrer le profil
              </button>
            </div>
          </div>
        </div>

        <div class="tab-content" id="tab-notifications">
          <div class="admin-card card-soft" style="margin-bottom:14px">
            <h3 style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <i data-lucide="mail" style="width:18px;height:18px"></i> Notifications par email
            </h3>
            <p style="opacity:.75;margin-bottom:12px">Choisissez quelles notifications vous souhaitez recevoir par email</p>

            ${renderSwitchRow('emailOrders','Nouvelles commandes','Recevoir un email à chaque nouvelle commande')}
            <div class="sep"></div>
            ${renderSwitchRow('emailStock','Alertes de stock','Être notifié quand un produit est en rupture de stock')}
            <div class="sep"></div>
            ${renderSwitchRow('emailNewCustomers','Nouveaux clients','Être notifié lors de l’inscription d’un nouveau client')}
          </div>

          <div style="display:flex;justify-content:flex-end;margin-top:14px">
            <button class="btn btn-gradient" id="saveNotificationsBtn" type="button">
              <i data-lucide="save" style="width:16px;height:16px;margin-right:8px"></i>
              Enregistrer les notifications
            </button>
          </div>
        </div>

        <div class="tab-content" id="tab-shop">
          <div class="admin-card card-soft" style="margin-bottom:14px">
            <h3 style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
              <i data-lucide="store" style="width:18px;height:18px"></i> Informations générales
            </h3>
            <p style="opacity:.75;margin-bottom:12px">Paramètres de base de votre boutique</p>

            <div style="margin-bottom:12px">
              <div class="label">Nom de la boutique</div>
              <input class="input" id="shopName" />
            </div>

            <div style="margin-bottom:12px">
              <div class="label">Description</div>
              <textarea class="input" id="shopDescription"></textarea>
            </div>

            <div class="form-grid-3">
              <div>
                <div class="label">Devise</div>
                <select class="input" id="shopCurrency">
                  <option value="EUR">Euro (€)</option>
                  <option value="USD">Dollar ($)</option>
                  <option value="GBP">Livre (£)</option>
                </select>
              </div>

              <div>
                <div class="label">Langue</div>
                <select class="input" id="shopLanguage">
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>

              <div>
                <div class="label">Fuseau horaire</div>
                <select class="input" id="shopTimezone">
                  <option value="Europe/Paris">Paris (UTC+1)</option>
                  <option value="Europe/London">Londres (UTC)</option>
                  <option value="America/New_York">New York (UTC-5)</option>
                </select>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;margin-top:14px">
            <button class="btn btn-gradient" id="saveShopBtn" type="button">
              <i data-lucide="save" style="width:16px;height:16px;margin-right:8px"></i>
              Enregistrer
            </button>
          </div>
        </div>
      </div>
    </div>
  `);

  bindAdminCommon();
  bindSettingsTabs();
  bindSettingsForm();
  refreshIcons();
}

function bindSettingsTabs(){
  const wrap = document.getElementById('settingsTabs');
  if(!wrap) return;

  const triggers = wrap.querySelectorAll('.tab-trigger');
  const contents = {
    profile: document.getElementById('tab-profile'),
    notifications: document.getElementById('tab-notifications'),
    shop: document.getElementById('tab-shop'),
  };

  function activate(name){
    triggers.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
    Object.entries(contents).forEach(([k, el]) => el?.classList.toggle('active', k === name));
    refreshIcons();
  }

  triggers.forEach(t=>{
    t.addEventListener('click', ()=>activate(t.dataset.tab));
  });
}

function bindSettingsForm(){
  const fName = document.getElementById('profileFirstName');
  const lName = document.getElementById('profileLastName');
  const email = document.getElementById('profileEmail');
  const phone = document.getElementById('profilePhone');

  const initialsEl = document.getElementById('profileInitials');
  const fullNameEl = document.getElementById('profileFullName');

  function syncProfilePreview(){
    const a = (fName?.value || 'A')[0] || 'A';
    const b = (lName?.value || 'U')[0] || 'U';
    if(initialsEl) initialsEl.textContent = `${a}${b}`.toUpperCase();
    if(fullNameEl) fullNameEl.textContent = `${fName?.value || ''} ${lName?.value || ''}`.trim();
  }
  [fName, lName].forEach(el => el?.addEventListener('input', syncProfilePreview));

  document.getElementById('avatarBtn')?.addEventListener('click', ()=>toast('Upload avatar (demo) ✔'));

  document.getElementById('saveProfileBtn')?.addEventListener('click', ()=>{
    settings.profile.firstName = String(fName?.value || '').trim() || 'Admin';
    settings.profile.lastName = String(lName?.value || '').trim() || 'User';
    settings.profile.email = String(email?.value || '').trim() || 'admin@mymanager.com';
    settings.profile.phone = String(phone?.value || '').trim();
    saveSettings();
    toast('Profil mis à jour ✔');
  });

  document.querySelectorAll('.switch input[type="checkbox"][data-key]').forEach(cb=>{
    cb.addEventListener('change', (e)=>{
      const el = e.currentTarget;
      const scope = el.getAttribute('data-scope');
      const key = el.getAttribute('data-key');
      if(!scope || !key || !settings[scope]) return;
      settings[scope][key] = el.checked;
    });
  });

  document.getElementById('saveNotificationsBtn')?.addEventListener('click', ()=>{
    saveSettings();
    toast('Notifications mises à jour ✔');
  });

  const sp = settings.shopPreferences;
  const shopName = document.getElementById('shopName');
  const shopDesc = document.getElementById('shopDescription');
  const shopCurrency = document.getElementById('shopCurrency');
  const shopLanguage = document.getElementById('shopLanguage');
  const shopTimezone = document.getElementById('shopTimezone');

  if(shopName) shopName.value = sp.shopName;
  if(shopDesc) shopDesc.value = sp.description;
  if(shopCurrency) shopCurrency.value = sp.currency;
  if(shopLanguage) shopLanguage.value = sp.language;
  if(shopTimezone) shopTimezone.value = sp.timezone;

  document.getElementById('saveShopBtn')?.addEventListener('click', ()=>{
    settings.shopPreferences.shopName = String(shopName?.value || '').trim();
    settings.shopPreferences.description = String(shopDesc?.value || '').trim();
    settings.shopPreferences.currency = String(shopCurrency?.value || 'EUR');
    settings.shopPreferences.language = String(shopLanguage?.value || 'fr');
    settings.shopPreferences.timezone = String(shopTimezone?.value || 'Europe/Paris');
    saveSettings();
    toast('Boutique mise à jour ✔');
  });
}

function bindAdminCommon(){
  document.getElementById('logoutBtn')?.addEventListener('click', ()=>{
    setAuth(false);
    navigate('#/admin/login');
  });
  document.getElementById('adminThemeBtn')?.addEventListener('click', toggleTheme);
}

/* =========================
   Cart UI rendering
========================= */
function updateCartUI(){
  

  // Update cart footer labels


  // Rest of your existing function...
  const count = totalItems();
  cartTitle.textContent = `Panier (${count})`;
    const checkoutBtnEl = document.getElementById('checkoutBtn');
  const clearCartBtnEl = document.getElementById('clearCartBtn');
  const cartTotalLabelEl = document.getElementById('cartTotalLabel');
  if (checkoutBtnEl) checkoutBtnEl.textContent = t('checkout');
  if (clearCartBtnEl) clearCartBtnEl.textContent = t('clearCart');
  if (cartTotalLabelEl) cartTotalLabelEl.textContent = t('total');

  if(count > 0){
    cartCountBadge.hidden = false;
    cartCountBadge.textContent = String(count);
  }else{
    cartCountBadge.hidden = true;
  }

  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const p = products.find(x=>x.id===id);
      return p ? { p, qty } : null;
    })
    .filter(Boolean);

  if(items.length === 0){
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div style="display:grid;place-items:center;margin-bottom:10px;opacity:.6">
          <i data-lucide="shopping-cart" style="width:54px;height:54px"></i>
        </div>
        <div style="font-weight:900;font-size:18px;color:hsl(var(--foreground))">Votre panier est vide</div>
        <div>Ajoutez des produits pour commencer</div>
      </div>
    `;
    cartFooter.hidden = true;
  }else{
    cartItemsEl.innerHTML = items.map(({p, qty}) => `
      <div class="cart-item">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" />
        <div class="info">
          <div class="name">${escapeHtml(p.name)}</div>
          <div class="p">${moneyEUR(p.price)}</div>
          <div class="qty-row">
            <button class="qty-btn" data-dec="${p.id}" aria-label="Diminuer" type="button">
              <i data-lucide="minus" style="width:14px;height:14px"></i>
            </button>
            <div class="qty-num">${qty}</div>
            <button class="qty-btn" data-inc="${p.id}" aria-label="Augmenter" type="button">
              <i data-lucide="plus" style="width:14px;height:14px"></i>
            </button>
          </div>
        </div>
        <button class="remove-btn" data-rm="${p.id}" aria-label="Supprimer" type="button">
          <i data-lucide="trash-2" style="width:18px;height:18px"></i>
        </button>
      </div>
    `).join('');

    cartTotalEl.textContent = moneyEUR(totalPrice());
    cartFooter.hidden = false;

    cartItemsEl.querySelectorAll('[data-dec]').forEach(b=>{
      b.addEventListener('click', (e)=>{
        const id = e.currentTarget.getAttribute('data-dec');
        updateQty(id, (cart[id] || 0) - 1);
      });
    });
    cartItemsEl.querySelectorAll('[data-inc]').forEach(b=>{
      b.addEventListener('click', (e)=>{
        const id = e.currentTarget.getAttribute('data-inc');
        updateQty(id, (cart[id] || 0) + 1);
      });
    });
    cartItemsEl.querySelectorAll('[data-rm]').forEach(b=>{
      b.addEventListener('click', (e)=>{
        const id = e.currentTarget.getAttribute('data-rm');
        removeFromCart(id);
      });
    });
  }

  refreshIcons();
}

/* =========================
   Router
========================= */
function getRoute(){
  const h = location.hash || '#/';
  if(h.startsWith('#/#')) return '#/'; // ancres
  return h;
}
function navigate(hash){ location.hash = hash; }

function renderRoute(){
  const route = getRoute();

  if(route === '#/' || route === ''){
    renderShop();
  }else if(route === '#/admin/login'){
    renderAdminLogin();
  }else if(route === '#/admin'){
    renderAdminDashboard();
  }else if(route === '#/admin/products'){
    renderAdminProducts();
  }else if(route === '#/admin/categories'){
    renderAdminCategories();
  }else if(route === '#/admin/suppliers'){
    renderAdminSuppliers();
  }else if(route === '#/admin/orders'){
    renderAdminOrders();
  }else if(route === '#/admin/customers'){
    renderAdminCustomers();
  }else if(route === '#/admin/settings'){
    renderAdminSettings();
  }else{
    renderShop();
  }

  refreshIcons();
}

/* =========================
   Events
========================= */
cartBtn?.addEventListener('click', ()=>{
  updateCartUI();
  openDrawer();
});
closeCartBtn?.addEventListener('click', closeDrawer);
overlay?.addEventListener('click', closeDrawer);

clearCartBtn?.addEventListener('click', clearCart);
checkoutBtn?.addEventListener('click', ()=>{
  if(totalItems() === 0) return;
  toast('Commande simulée ✔');
  clearCart();
  closeDrawer();
});

/* ✅ Mobile menu events */
mobileMenuBtn?.addEventListener('click', ()=>{
  if(mobileMenu.hidden) openMobileMenu();
  else closeMobile();
});
closeMobileMenuBtn?.addEventListener('click', closeMobile);
mobileMenuBackdrop?.addEventListener('click', closeMobile);

mobileMenu?.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  if (a) closeMobile();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 720) closeMobile();
});

themeToggle?.addEventListener('click', toggleTheme);

window.addEventListener('hashchange', ()=>{
  closeMobile();
  renderRoute();
});

/* =========================
   Utils
========================= */
function refreshIcons(){
  if(window.lucide && typeof window.lucide.createIcons === 'function'){
    window.lucide.createIcons();
  }
}
function escapeHtml(str){
  return String(str)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#039;");
}
/* =========================
   ✅ Dashboard Charts (Canvas)
========================= */

function cssHslVar(name){
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if(!v) return null;

  // déjà au format classique: "174, 72%, 40%"
  if (v.includes(',')) return `hsl(${v})`;

  // formats possibles:
  // "174 72% 40%"
  // "174 72% 40% / 0.9"
  const parts = v.split('/').map(s => s.trim());
  const hsl = parts[0].split(/\s+/).filter(Boolean);
  if (hsl.length < 3) return null;

  const h = hsl[0];
  const s = hsl[1];
  const l = hsl[2];

  if (parts[1]) {
    const a = parts[1];
    return `hsla(${h}, ${s}, ${l}, ${a})`;
  }
  return `hsl(${h}, ${s}, ${l})`;
}


function fitCanvas(canvas){
  if(!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // drawing in CSS pixels
}

function drawAreaChart(canvas, data){
  if(!canvas) return;
  fitCanvas(canvas);
  const ctx = canvas.getContext('2d');

  const w = canvas.getBoundingClientRect().width;
  const h = canvas.getBoundingClientRect().height;

  ctx.clearRect(0,0,w,h);

  const padding = { l: 44, r: 14, t: 12, b: 34 };
  const plotW = w - padding.l - padding.r;
  const plotH = h - padding.t - padding.b;

  const border = cssHslVar('--border') || 'rgba(0,0,0,.12)';
  const muted = cssHslVar('--muted-foreground') || 'rgba(0,0,0,.55)';
  const primary = cssHslVar('--primary') || 'hsl(174, 72%, 50%)';

  const maxV = Math.max(...data.map(d=>d.sales));
  const minV = 0;

  // grid
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.setLineDash([4,4]);
  for(let i=0;i<=4;i++){
    const y = padding.t + (plotH * i/4);
    ctx.beginPath();
    ctx.moveTo(padding.l, y);
    ctx.lineTo(padding.l + plotW, y);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const xFor = (i)=> padding.l + (plotW * (i/(data.length-1 || 1)));
  const yFor = (v)=> padding.t + plotH - (plotH * ((v-minV)/(maxV-minV || 1)));

  // area gradient
  const g = ctx.createLinearGradient(0, padding.t, 0, padding.t + plotH);

// convertit "hsl(...)" -> "hsla(..., alpha)" en gardant un format valide pour Canvas
function withAlpha(color, alpha){
  if(!color) return `rgba(0,0,0,${alpha})`;
  if(color.startsWith('hsla(')){
    return color.replace(/,\s*[\d.]+\)\s*$/, `, ${alpha})`);
  }
  if(color.startsWith('hsl(')){
    return color.replace('hsl(', 'hsla(').replace(')', `, ${alpha})`);
  }
  // si jamais c'est déjà un rgb/hex, on le laisse
  return color;
}

g.addColorStop(0, withAlpha(primary, 0.25));
g.addColorStop(1, withAlpha(primary, 0));


  // area path
  ctx.beginPath();
  data.forEach((d,i)=>{
    const x = xFor(i);
    const y = yFor(d.sales);
    if(i===0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  });
  ctx.lineTo(xFor(data.length-1), padding.t + plotH);
  ctx.lineTo(xFor(0), padding.t + plotH);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();

  // line
  ctx.beginPath();
  data.forEach((d,i)=>{
    const x = xFor(i);
    const y = yFor(d.sales);
    if(i===0) ctx.moveTo(x,y);
    else ctx.lineTo(x,y);
  });
  ctx.strokeStyle = primary;
  ctx.lineWidth = 2;
  ctx.stroke();

  // x labels
  ctx.fillStyle = muted;
  ctx.font = '800 12px Inter, system-ui, sans-serif';
  data.forEach((d,i)=>{
    const x = xFor(i);
    const y = padding.t + plotH + 22;
    ctx.textAlign = 'center';
    ctx.fillText(d.name, x, y);
  });

  // y labels
  ctx.textAlign = 'right';
  for(let i=0;i<=4;i++){
    const v = Math.round(maxV * (1 - i/4));
    const y = padding.t + (plotH * i/4) + 4;
    ctx.fillText(String(v), padding.l - 8, y);
  }
}

function drawBarChart(canvas, data){
  if(!canvas) return;
  fitCanvas(canvas);
  const ctx = canvas.getContext('2d');

  const w = canvas.getBoundingClientRect().width;
  const h = canvas.getBoundingClientRect().height;

  ctx.clearRect(0,0,w,h);

  const padding = { l: 44, r: 14, t: 12, b: 34 };
  const plotW = w - padding.l - padding.r;
  const plotH = h - padding.t - padding.b;

  const border = cssHslVar('--border') || 'rgba(0,0,0,.12)';
  const muted = cssHslVar('--muted-foreground') || 'rgba(0,0,0,.55)';
  const primary = cssHslVar('--primary') || 'hsl(174, 72%, 50%)';

  const maxV = Math.max(...data.map(d=>d.orders), 1);

  // grid
  ctx.strokeStyle = border;
  ctx.lineWidth = 1;
  ctx.setLineDash([4,4]);
  for(let i=0;i<=4;i++){
    const y = padding.t + (plotH * i/4);
    ctx.beginPath();
    ctx.moveTo(padding.l, y);
    ctx.lineTo(padding.l + plotW, y);
    ctx.stroke();
  }
  ctx.setLineDash([]);

  const gap = 12;
  const barW = Math.max(10, (plotW - gap*(data.length-1)) / data.length);

  // bars
  data.forEach((d,i)=>{
    const x = padding.l + i*(barW+gap);
    const barH = (d.orders/maxV) * plotH;
    const y = padding.t + plotH - barH;

    ctx.fillStyle = primary;
    roundRect(ctx, x, y, barW, barH, 6);
    ctx.fill();
  });

  // x labels
  ctx.fillStyle = muted;
  ctx.font = '800 12px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  data.forEach((d,i)=>{
    const x = padding.l + i*(barW+gap) + barW/2;
    const y = padding.t + plotH + 22;
    ctx.fillText(d.name, x, y);
  });

  // y labels
  ctx.textAlign = 'right';
  for(let i=0;i<=4;i++){
    const v = Math.round(maxV * (1 - i/4));
    const y = padding.t + (plotH * i/4) + 4;
    ctx.fillText(String(v), padding.l - 8, y);
  }
}

function drawPieChart(canvas, data){
  if(!canvas) return;
  fitCanvas(canvas);
  const ctx = canvas.getContext('2d');

  const w = canvas.getBoundingClientRect().width;
  const h = canvas.getBoundingClientRect().height;
  ctx.clearRect(0,0,w,h);

  // Responsive: légende à droite si assez large, sinon en bas
  const legendRight = w >= 420;

  const padding = 18;
  const legendW = legendRight ? Math.min(190, Math.max(160, w * 0.32)) : 0;
  const chartW = legendRight ? (w - padding*2 - legendW) : (w - padding*2);
  const chartH = legendRight ? (h - padding*2) : (h - padding*2 - 70);

  const cx = padding + chartW / 2;
  const cy = padding + chartH / 2;

  const rOuter = Math.max(40, Math.min(chartW, chartH) * 0.38);
  const rInner = rOuter * 0.62;

  const total = data.reduce((s,d)=>s + (Number(d.value)||0), 0) || 1;

  // Donut
  let a = -Math.PI/2;
  data.forEach(d=>{
    const v = Number(d.value)||0;
    const slice = (v/total) * Math.PI*2;

    ctx.beginPath();
    ctx.moveTo(cx,cy);
    ctx.arc(cx,cy,rOuter,a,a+slice);
    ctx.closePath();
    ctx.fillStyle = d.color || '#999';
    ctx.fill();

    a += slice;
  });

  // Trou
  ctx.beginPath();
  ctx.arc(cx,cy,rInner,0,Math.PI*2);
  ctx.closePath();
  ctx.fillStyle = cssHslVar('--card') || '#fff';
  ctx.fill();

  // Titre au centre (optionnel, joli)
  ctx.fillStyle = cssHslVar('--foreground') || '#111';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 13px Inter, system-ui, sans-serif';
  ctx.fillText('Catégories', cx, cy - 8);
  ctx.font = '800 12px Inter, system-ui, sans-serif';
  ctx.fillStyle = cssHslVar('--muted-foreground') || 'rgba(0,0,0,.55)';
  ctx.fillText('Répartition', cx, cy + 12);

  // Légende (à droite ou en bas)
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const fg = cssHslVar('--foreground') || '#111';
  const muted = cssHslVar('--muted-foreground') || 'rgba(0,0,0,.55)';

  const rowH = 22;
  const box = 12;

  let lx, ly;
  if(legendRight){
    lx = padding + chartW + 16;
    ly = padding + 20;
  }else{
    lx = padding + 10;
    ly = padding + chartH + 26;
  }

  data.forEach((d,i)=>{
    const y = ly + i*rowH;

    // carré couleur
    ctx.fillStyle = d.color || '#999';
    ctx.fillRect(lx, y - box/2, box, box);

    // nom + %
    const pct = Math.round((Number(d.value)||0) / total * 100);
    ctx.font = '900 12px Inter, system-ui, sans-serif';
    ctx.fillStyle = fg;
    ctx.fillText(d.name, lx + box + 10, y);

    ctx.font = '800 12px Inter, system-ui, sans-serif';
    ctx.fillStyle = muted;
    ctx.fillText(`${pct}%`, lx + box + 10 + 110, y);
  });
}

function roundRect(ctx, x, y, w, h, r){
  const rr = Math.min(r, w/2, h/2);
  ctx.beginPath();
  ctx.moveTo(x+rr, y);
  ctx.arcTo(x+w, y, x+w, y+h, rr);
  ctx.arcTo(x+w, y+h, x, y+h, rr);
  ctx.arcTo(x, y+h, x, y, rr);
  ctx.arcTo(x, y, x+w, y, rr);
  ctx.closePath();
}

function initDashboardCharts(){
  const salesCanvas = document.getElementById('salesAreaCanvas');
  const pieCanvas = document.getElementById('categoryPieCanvas');
  const barCanvas = document.getElementById('ordersBarCanvas');

  if(!salesCanvas || !pieCanvas || !barCanvas) return;

  drawAreaChart(salesCanvas, salesData);
  drawPieChart(pieCanvas, categoryData);
  drawBarChart(barCanvas, salesData);
}

// redraw on resize (only when dashboard is visible)
window.addEventListener('resize', ()=>{
  if(getRoute() === '#/admin') initDashboardCharts();
});




/* =========================
   Language Dropdown Handlers
========================= */
const langBtn = document.getElementById('langBtn');
const langMenu = document.getElementById('langMenu');
const langOptions = document.querySelectorAll('.lang-option');

if (langBtn && langMenu) {
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.hidden = !langMenu.hidden;
  });
  
  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
      langMenu.hidden = true;
    }
  });
}

langOptions.forEach(option => {
  option.addEventListener('click', () => {
    const lang = option.getAttribute('data-lang');
    setLanguage(lang);
    langMenu.hidden = true;
  });
});
// --- FONCTIONS DE GESTION ---
window.viewProduct = (id) => {
  const p = products.find(x => x.id === id);
  openAdminModal("Détails", `<p><strong>${p.name}</strong></p><p>${p.description}</p>`);
};

window.editProduct = (id) => {
  const p = products.find(x => x.id === id);
  const body = `
    <form class="admin-form" onsubmit="saveProduct(event, '${id}')">
      <input type="text" id="editName" value="${p.name}">
      <input type="number" id="editPrice" value="${p.price}">
      <button type="submit" class="btn btn-gradient">Enregistrer</button>
    </form>`;
  openAdminModal("Modifier Produit", body);
};

window.saveProduct = (e, id) => {
  e.preventDefault();
  const p = products.find(x => x.id === id);
  p.name = document.getElementById('editName').value;
  p.price = parseFloat(document.getElementById('editPrice').value);
  closeAdminModal();
  renderAdminProducts(); // Rafraîchir
};

window.deleteOrder = (id) => {
  if(confirm("Supprimer cette commande ?")) {
    const idx = orders.findIndex(x => x.id === id);
    orders.splice(idx, 1);
    renderAdminOrders();
  }
};

window.deleteCustomer = (id) => {
  if(confirm("Supprimer ce client ?")) {
    const idx = customers.findIndex(x => x.id === id);
    customers.splice(idx, 1);
    renderAdminCustomers();
  }
};

// --- UTILITAIRES ---
function openAdminModal(title, content) {
  document.getElementById('modalTitle').innerText = title;
  document.getElementById('modalBody').innerHTML = content;
  document.getElementById('adminModal').hidden = false;
  lucide.createIcons();
}
window.closeAdminModal = () => document.getElementById('adminModal').hidden = true;


// --- AJOUTER UNE COMMANDE ---
function openAddOrderForm() {
  const content = `
    <form class="admin-form" id="addOrderForm">
      <label>Nom du Client</label>
      <input type="text" id="custName" required placeholder="Ex: Jean Dupont">
      
      <label>Email du Client</label>
      <input type="email" id="custEmail" required placeholder="jean@example.com">
      
      <label>Montant Total (€)</label>
      <input type="number" id="orderTotal" step="0.01" required>
      
      <label>Statut</label>
      <select id="orderStatus">
        <option value="pending">En attente</option>
        <option value="processing">En cours</option>
        <option value="delivered">Livré</option>
      </select>
      
      <button type="submit" class="btn btn-gradient w-full" style="margin-top:15px;">Créer la commande</button>
    </form>
  `;
  openAdminModal("Nouvelle Commande", content);

  document.getElementById('addOrderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newOrder = {
      id: 'ORD-' + Math.random().toString(36).substr(2, 5).toUpperCase(),
      customer: { 
        name: document.getElementById('custName').value, 
        email: document.getElementById('custEmail').value 
      },
      total: parseFloat(document.getElementById('orderTotal').value),
      status: document.getElementById('orderStatus').value,
      createdAt: new Date(),
      items: [] // Commande manuelle vide d'articles par défaut
    };
    orders.unshift(newOrder); // Ajouter au début de la liste
    closeAdminModal();
    renderAdminOrders();
    toast("Commande ajoutée avec succès !");
  });
}

// --- MODIFIER UNE COMMANDE ---
function openEditOrderForm(id) {
  const o = orders.find(x => x.id === id);
  if(!o) return;

  const content = `
    <form class="admin-form" id="editOrderForm">
      <label>Nom du Client</label>
      <input type="text" id="editCustName" value="${escapeHtml(o.customer.name)}" required>
      
      <label>Montant Total (€)</label>
      <input type="number" id="editOrderTotal" value="${o.total}" step="0.01" required>
      
      <label>Statut</label>
      <select id="editOrderStatus">
        <option value="pending" ${o.status==='pending'?'selected':''}>En attente</option>
        <option value="processing" ${o.status==='processing'?'selected':''}>En cours</option>
        <option value="delivered" ${o.status==='delivered'?'selected':''}>Livré</option>
      </select>
      
      <button type="submit" class="btn btn-gradient w-full" style="margin-top:15px;">Sauvegarder les modifications</button>
    </form>
  `;
  openAdminModal("Modifier Commande " + id, content);

  document.getElementById('editOrderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    o.customer.name = document.getElementById('editCustName').value;
    o.total = parseFloat(document.getElementById('editOrderTotal').value);
    o.status = document.getElementById('editOrderStatus').value;
    
    closeAdminModal();
    renderAdminOrders();
    toast("Commande mise à jour !");
  });
}

/* =========================
   ✅ Admin Categories & Suppliers (CRUD)
========================= */
const adminCategoriesState = { q: '' };
const adminSuppliersState  = { q: '' };

function getAdminFilteredCategories(){
  const q = (adminCategoriesState.q || '').trim().toLowerCase();
  let list = managedCategories.slice();

  if(q){
    list = list.filter(c => {
      const hay = `${c.slug} ${c.name}`.toLowerCase();
      return hay.includes(q);
    });
  }

  list.sort((a,b)=> String(a.name || a.slug).localeCompare(String(b.name || b.slug)));
  return list;
}

function renderAdminCategories(){
  if(!requireAuthOrRedirect()) return;

  const total = managedCategories.length;

  app.innerHTML = adminLayout('#/admin/categories', `
    <div class="admin-card">
      <div class="admin-products-head">
        <div>
          <h2>Catégories</h2>
          <div class="admin-products-sub">${total} catégories au total</div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end">
          <button class="btn btn-outline" id="resetCategoriesBtn" type="button" title="Restaurer les catégories par défaut">
            <i data-lucide="rotate-ccw" style="width:16px;height:16px;margin-right:8px"></i>
            Réinitialiser
          </button>

          <button class="btn btn-gradient" id="addCategoryBtn" type="button">
            <i data-lucide="plus" style="width:16px;height:16px;margin-right:8px"></i>
            Ajouter une catégorie
          </button>
        </div>
      </div>

      <div class="admin-products-toolbar">
        <div class="searchbar">
          <i data-lucide="search" style="width:18px;height:18px"></i>
          <input id="catSearch" placeholder="Rechercher une catégorie..." value="${escapeHtml(adminCategoriesState.q)}" />
        </div>
      </div>

      <div id="adminCategoriesTableWrap"></div>
    </div>
  `);

  bindAdminCommon();
  refreshIcons();
  renderAdminCategoriesTable();

  document.getElementById('resetCategoriesBtn')?.addEventListener('click', ()=>{
    const msg = 'Réinitialiser les catégories ? Vos catégories personnalisées seront remplacées par les catégories par défaut.';
    if(!confirm(msg)) return;

    managedCategories = DEFAULT_CATEGORIES.slice();
    persistCategories();
    adminCategoriesState.q = '';
    const input = document.getElementById('catSearch');
    if(input) input.value = '';
    renderAdminCategoriesTable();
    toast('Catégories réinitialisées ✔');
  });

  document.getElementById('addCategoryBtn')?.addEventListener('click', openAddCategoryForm);
  document.getElementById('catSearch')?.addEventListener('input', (e)=>{
    adminCategoriesState.q = String(e.target.value || '');
    renderAdminCategoriesTable();
  });
}

function renderAdminCategoriesTable(){
  const wrap = document.getElementById('adminCategoriesTableWrap');
  if(!wrap) return;

  const list = getAdminFilteredCategories();

  // UI "cards" (plus lisible, proche du style dashboard/suppliers)
  wrap.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; margin:8px 0 14px; flex-wrap:wrap;">
      <div style="opacity:.75; font-weight:700;">
        ${list.length} catégorie(s) affichée(s)
      </div>
      <div style="opacity:.75; font-size:12px; font-weight:700;">
        Astuce : le <b>slug</b> sert à classer les produits.
      </div>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;">
      ${list.map(c => {
        const used = products.filter(p => p.category === c.slug).length;
        const initials = String(c.name || c.slug || 'C').trim().slice(0,2).toUpperCase();
        return `
          <div class="card" style="border:1px solid hsl(var(--border)); border-radius:16px; padding:14px; background: hsl(var(--card));">
            <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
              <div style="display:flex; gap:12px; align-items:center; min-width:0;">
                <div style="width:44px;height:44px;border-radius:14px; display:grid; place-items:center; font-weight:900; background: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-foreground))); color: hsl(var(--background)); flex:0 0 auto;">
                  ${escapeHtml(initials)}
                </div>
                <div style="min-width:0;">
                  <div style="font-weight:900; font-size:15px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(c.name || c.slug)}</div>
                  <div style="opacity:.75; font-weight:800; font-size:12px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(c.slug)}</div>
                </div>
              </div>

              <div class="row-actions" style="display:flex; gap:8px; justify-content:flex-end;">
                <button class="act-btn" data-view="${escapeHtml(c.id)}" title="Voir"><i data-lucide="eye"></i></button>
                <button class="act-btn" data-edit="${escapeHtml(c.id)}" title="Modifier"><i data-lucide="pencil"></i></button>
                <button class="act-btn" data-del="${escapeHtml(c.id)}" title="Supprimer"><i data-lucide="trash-2"></i></button>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:12px; gap:10px;">
              <div style="opacity:.8; font-weight:800; font-size:12px;">
                Produits : <span style="font-weight:900;">${used}</span>
              </div>
              <div style="opacity:.7; font-weight:700; font-size:12px;">
                ID : ${escapeHtml(c.id)}
              </div>
            </div>
          </div>
        `;
      }).join('')}

      ${!list.length ? `
        <div style="grid-column:1/-1; text-align:center; opacity:.7; padding:18px; border:1px dashed hsl(var(--border)); border-radius:16px;">
          Aucune catégorie
        </div>
      ` : ''}
    </div>
  `;

  wrap.querySelectorAll('[data-view]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-view');
      const c = managedCategories.find(x => x.id === id);
      if(!c) return;
      const content = `
        <div style="display:grid; gap:10px;">
          <div><strong>Nom :</strong> ${escapeHtml(c.name || '')}</div>
          <div><strong>Slug :</strong> ${escapeHtml(c.slug || '')}</div>
          <div style="opacity:.75;">Astuce : le slug sert à classer les produits.</div>
        </div>
      `;
      openAdminModal('Détails catégorie', content);
    });
  });

  wrap.querySelectorAll('[data-edit]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-edit');
      openEditCategoryForm(id);
    });
  });

  wrap.querySelectorAll('[data-del]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-del');
      const idx = managedCategories.findIndex(x => x.id === id);
      if(idx === -1) return;

      const cat = managedCategories[idx];
      const used = products.filter(p => p.category === cat.slug).length;

      const msg = used
        ? `Cette catégorie est utilisée par ${used} produit(s). Supprimer quand même ?`
        : `Supprimer la catégorie "${cat.name || cat.slug}" ?`;

      if(confirm(msg)){
        managedCategories.splice(idx, 1);

        // ✅ Si l'utilisateur supprime tout : on restaure automatiquement les catégories par défaut
        // (et donc l'UI revient comme avant la suppression)
        if(managedCategories.length === 0) managedCategories = DEFAULT_CATEGORIES.slice();

        persistCategories();

        // si la catégorie supprimée était sélectionnée dans les filtres produits
        if(adminProductsState?.category === cat.slug){
          adminProductsState.category = 'all';
        }

        renderAdminCategoriesTable();
        toast('Catégorie supprimée ✔');
      }
    });
  });

  refreshIcons();
}

function openAddCategoryForm(){
  const content = `
    <form class="admin-form" id="addCategoryForm">
      <div>
        <label>Nom</label>
        <input type="text" id="catName" required placeholder="Ex: Accessoires" />
      </div>
      <div>
        <label>Slug (sans espaces)</label>
        <input type="text" id="catSlug" required placeholder="Ex: accessoires" />
      </div>
      <button type="submit" class="btn btn-gradient w-full">Ajouter</button>
    </form>
  `;
  openAdminModal('Nouvelle catégorie', content);

  document.getElementById('addCategoryForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = String(document.getElementById('catName')?.value || '').trim();
    let slug = String(document.getElementById('catSlug')?.value || '').trim().toLowerCase();
    slug = slug.replace(/\s+/g,'-');

    if(!name || !slug) return;

    if(managedCategories.some(c => c.slug === slug)){
      toast('Slug déjà utilisé ❗');
      return;
    }

    const item = { id: makeId('cat'), name, slug };
    managedCategories.unshift(item);
    persistCategories();

    closeAdminModal();
    renderAdminCategoriesTable();
    toast('Catégorie ajoutée ✔');
  });
}

function openEditCategoryForm(id){
  const c = managedCategories.find(x => x.id === id);
  if(!c) return;

  const oldSlug = c.slug;

  const content = `
    <form class="admin-form" id="editCategoryForm">
      <div>
        <label>Nom</label>
        <input type="text" id="editCatName" required value="${escapeHtml(c.name || '')}" />
      </div>
      <div>
        <label>Slug (sans espaces)</label>
        <input type="text" id="editCatSlug" required value="${escapeHtml(c.slug || '')}" />
      </div>
      <button type="submit" class="btn btn-gradient w-full">Sauvegarder</button>
    </form>
  `;
  openAdminModal('Modifier catégorie', content);

  document.getElementById('editCategoryForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = String(document.getElementById('editCatName')?.value || '').trim();
    let slug = String(document.getElementById('editCatSlug')?.value || '').trim().toLowerCase();
    slug = slug.replace(/\s+/g,'-');

    if(!name || !slug) return;

    if(managedCategories.some(x => x.slug === slug && x.id !== id)){
      toast('Slug déjà utilisé ❗');
      return;
    }

    c.name = name;
    c.slug = slug;
    persistCategories();

    // Si le slug change, on met à jour les produits qui utilisaient l'ancien slug
    if(oldSlug && oldSlug !== slug){
      for(const p of products){
        if(p.category === oldSlug) p.category = slug;
      }
      // Mettre à jour aussi dans customProducts pour cohérence
      for(const cp of customProducts){
        if(cp.category === oldSlug) cp.category = slug;
      }
      persistCustomProducts();
    }

    closeAdminModal();
    renderAdminCategoriesTable();
    toast('Catégorie mise à jour ✔');
  });
}

/* -------- Fournisseurs -------- */

function getAdminFilteredSuppliers(){
  const q = (adminSuppliersState.q || '').trim().toLowerCase();
  let list = suppliers.slice();

  if(q){
    list = list.filter(s => {
      const hay = `${s.name} ${s.email || ''} ${s.phone || ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  list.sort((a,b)=> String(a.name || '').localeCompare(String(b.name || '')));
  return list;
}

function renderAdminSuppliers(){
  if(!requireAuthOrRedirect()) return;

  const total = suppliers.length;

  app.innerHTML = adminLayout('#/admin/suppliers', `
    <div class="admin-card">
      <div class="admin-products-head">
        <div>
          <h2>Fournisseurs</h2>
          <div class="admin-products-sub">${total} fournisseurs au total</div>
        </div>

        <button class="btn btn-gradient" id="addSupplierBtn" type="button">
          <i data-lucide="plus" style="width:16px;height:16px;margin-right:8px"></i>
          Ajouter un fournisseur
        </button>
      </div>

      <div class="admin-products-toolbar">
        <div class="searchbar">
          <i data-lucide="search" style="width:18px;height:18px"></i>
          <input id="supSearch" placeholder="Rechercher un fournisseur..." value="${escapeHtml(adminSuppliersState.q)}" />
        </div>
      </div>

      <div id="adminSuppliersTableWrap"></div>
    </div>
  `);

  bindAdminCommon();
  refreshIcons();
  renderAdminSuppliersTable();

  document.getElementById('addSupplierBtn')?.addEventListener('click', openAddSupplierForm);
  document.getElementById('supSearch')?.addEventListener('input', (e)=>{
    adminSuppliersState.q = String(e.target.value || '');
    renderAdminSuppliersTable();
  });
}

function renderAdminSuppliersTable(){
  const wrap = document.getElementById('adminSuppliersTableWrap');
  if(!wrap) return;

  const list = getAdminFilteredSuppliers();

  wrap.innerHTML = `
    <table class="table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Email</th>
          <th>Téléphone</th>
          <th style="text-align:right;">Actions</th>
        </tr>
      </thead>
      <tbody>
        ${list.map(s => `
          <tr>
            <td><strong>${escapeHtml(s.name || '')}</strong></td>
            <td style="opacity:.75; font-weight:800;">${escapeHtml(s.email || '-')}</td>
            <td style="opacity:.75; font-weight:800;">${escapeHtml(s.phone || '-')}</td>
            <td style="text-align:right;">
              <div class="row-actions" style="justify-content:flex-end;">
                <button class="act-btn" data-view="${escapeHtml(s.id)}" title="Voir">
                  <i data-lucide="eye"></i>
                </button>
                <button class="act-btn" data-edit="${escapeHtml(s.id)}" title="Modifier">
                  <i data-lucide="pencil"></i>
                </button>
                <button class="act-btn" data-del="${escapeHtml(s.id)}" title="Supprimer">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </td>
          </tr>
        `).join('')}
        ${!list.length ? `<tr><td colspan="4" style="text-align:center; opacity:.7; padding:18px;">Aucun fournisseur</td></tr>` : ''}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-view]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-view');
      const s = suppliers.find(x => x.id === id);
      if(!s) return;
      const content = `
        <div style="display:grid; gap:10px;">
          <div><strong>Nom :</strong> ${escapeHtml(s.name || '')}</div>
          <div><strong>Email :</strong> ${escapeHtml(s.email || '')}</div>
          <div><strong>Téléphone :</strong> ${escapeHtml(s.phone || '')}</div>
          <div><strong>Adresse :</strong> ${escapeHtml(s.address || '')}</div>
        </div>
      `;
      openAdminModal('Détails fournisseur', content);
    });
  });

  wrap.querySelectorAll('[data-edit]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-edit');
      openEditSupplierForm(id);
    });
  });

  wrap.querySelectorAll('[data-del]').forEach(b=>{
    b.addEventListener('click', (e)=>{
      const id = e.currentTarget.getAttribute('data-del');
      const idx = suppliers.findIndex(x => x.id === id);
      if(idx === -1) return;
      if(confirm(`Supprimer le fournisseur "${suppliers[idx].name}" ?`)){
        suppliers.splice(idx, 1);
        persistSuppliers();
        renderAdminSuppliersTable();
        toast('Fournisseur supprimé ✔');
      }
    });
  });

  refreshIcons();
}

function openAddSupplierForm(){
  const content = `
    <form class="admin-form" id="addSupplierForm">
      <div>
        <label>Nom</label>
        <input type="text" id="supName" required placeholder="Ex: TechDistrib" />
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label>Email</label>
          <input type="email" id="supEmail" placeholder="contact@exemple.com" />
        </div>
        <div>
          <label>Téléphone</label>
          <input type="text" id="supPhone" placeholder="+212..." />
        </div>
      </div>
      <div>
        <label>Adresse</label>
        <input type="text" id="supAddress" placeholder="Ville, Rue, ..." />
      </div>
      <button type="submit" class="btn btn-gradient w-full">Ajouter</button>
    </form>
  `;
  openAdminModal('Nouveau fournisseur', content);

  document.getElementById('addSupplierForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = String(document.getElementById('supName')?.value || '').trim();
    const email = String(document.getElementById('supEmail')?.value || '').trim();
    const phone = String(document.getElementById('supPhone')?.value || '').trim();
    const address = String(document.getElementById('supAddress')?.value || '').trim();

    if(!name) return;

    const item = { id: makeId('sup'), name, email, phone, address };
    suppliers.unshift(item);
    persistSuppliers();

    closeAdminModal();
    renderAdminSuppliersTable();
    toast('Fournisseur ajouté ✔');
  });
}

function openEditSupplierForm(id){
  const s = suppliers.find(x => x.id === id);
  if(!s) return;

  const content = `
    <form class="admin-form" id="editSupplierForm">
      <div>
        <label>Nom</label>
        <input type="text" id="editSupName" required value="${escapeHtml(s.name || '')}" />
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <label>Email</label>
          <input type="email" id="editSupEmail" value="${escapeHtml(s.email || '')}" />
        </div>
        <div>
          <label>Téléphone</label>
          <input type="text" id="editSupPhone" value="${escapeHtml(s.phone || '')}" />
        </div>
      </div>
      <div>
        <label>Adresse</label>
        <input type="text" id="editSupAddress" value="${escapeHtml(s.address || '')}" />
      </div>
      <button type="submit" class="btn btn-gradient w-full">Sauvegarder</button>
    </form>
  `;
  openAdminModal('Modifier fournisseur', content);

  document.getElementById('editSupplierForm')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    s.name = String(document.getElementById('editSupName')?.value || '').trim();
    s.email = String(document.getElementById('editSupEmail')?.value || '').trim();
    s.phone = String(document.getElementById('editSupPhone')?.value || '').trim();
    s.address = String(document.getElementById('editSupAddress')?.value || '').trim();

    persistSuppliers();

    closeAdminModal();
    renderAdminSuppliersTable();
    toast('Fournisseur mis à jour ✔');
  });
}


/* =========================
   Init
========================= */

// Initialize language system


initLanguage();

applyThemeFromStorage();
renderRoute();
updateCartUI();
