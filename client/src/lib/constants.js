export const emptyProduct = { name: "", category: "Desktop", mrp: "", price: "", stock: "", image: "", imagePublicId: "", description: "" };

export const emptyCarouselSlide = { eyebrow: "Exclusive offer", title: "", body: "", badge: "", buttonLabel: "Shop now", buttonRoute: "#products", image: "", imagePublicId: "", sortOrder: 1, active: true };

export const emptyAuth = { name: "", email: "", password: "" };

export const productCategories = ["Desktop", "Laptop", "Monitor", "Accessory", "Networking"];

export const orderStatuses = ["Processing", "Ready", "Completed", "Cancelled"];

export const fallbackCarouselSlide = {
  eyebrow: "Exclusive offer",
  title: "Info Systems deals",
  body: "Shop reliable computers, accessories, and networking gear with clear pricing and quick support.",
  badge: "Featured",
  buttonLabel: "Shop products",
  buttonRoute: "#products",
  image: ""
};

export const CART_STORAGE_KEY = "mern-cart";
