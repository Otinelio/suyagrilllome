export const ADMIN_PASSWORD = "suya2025";
export const CUISINE_PASSWORD = "cuisine2025";

export const DEFAULT_DATA = {
  restaurant: {
    name: "Suya Grill Lomé",
    tagline: "La braise. L'épice. Le partage.",
    whatsapp: "+22890000000",
    address: "Lomé, Togo",
    hours: "Mardi–Samedi 18h–23h",
    instagram: "@suya.grill.lome",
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
    { id: "item_1", categoryId: "cat_1", name: "Suya Signature Bœuf", description: "Brochettes de bœuf marinées dans notre mélange d'épices maison, grillées sur braise vive.", price: 3500, imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1", available: true, order: 0 },
    { id: "item_2", categoryId: "cat_1", name: "Suya Piment Fort", description: "Pour les amateurs d'épices intenses. Bœuf, yaji, piment Lomé, oignon grillé.", price: 4000, imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947", available: true, order: 1 },
    { id: "item_3", categoryId: "cat_4", name: "Poulet Grillé Entier", description: "Demi-poulet mariné 24h, grillé à la braise, servi avec sauce piment maison.", price: 6500, imageUrl: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4", available: true, order: 0 },
    { id: "item_4", categoryId: "cat_5", name: "Thiof Grillé", description: "Poisson tilapia entier mariné aux herbes locales, grillé à la flamme.", price: 5500, imageUrl: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6", available: true, order: 0 },
    { id: "item_5", categoryId: "cat_6", name: "Plantains Braisés", description: "Plantains mûrs grillés à la braise, dorés et caramélisés.", price: 1500, imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d", available: true, order: 0 },
    { id: "item_6", categoryId: "cat_8", name: "Jus Gingembre-Citron", description: "Pressé maison, gingembre frais, citron vert, sucre de canne.", price: 1200, imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd", available: true, order: 0 }
  ]
};

export function getRestaurantData() {
  try {
    const stored = localStorage.getItem("restaurantData");
    return stored ? JSON.parse(stored) : DEFAULT_DATA;
  } catch {
    return DEFAULT_DATA;
  }
}

export function saveRestaurantData(data: any) {
  localStorage.setItem("restaurantData", JSON.stringify(data));
}

export function getOrders() {
  try {
    return JSON.parse(localStorage.getItem("legrm_orders") || "[]");
  } catch {
    return [];
  }
}

export function saveOrders(orders: any[]) {
  localStorage.setItem("legrm_orders", JSON.stringify(orders));
  // dispatch storage event for same-window updates if needed, though usually handled by react state.
  window.dispatchEvent(new Event('storage'));
}

export function updateOrderStatus(orderId: string, newStatus: string) {
  const orders = getOrders();
  const idx = orders.findIndex((o: any) => o.id === orderId);
  if (idx !== -1) {
    orders[idx].status = newStatus;
    orders[idx].statusUpdatedAt = Date.now();
    saveOrders(orders);
  }
}
