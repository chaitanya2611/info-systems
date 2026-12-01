const routes = new Set(["store", "cart", "login", "signup", "orders", "chats", "admin"]);

export function getRoute() {
  const value = window.location.hash.replace("#/", "").replace("#", "") || "store";
  return routes.has(value) ? value : "store";
}

export function go(route) {
  window.location.hash = `/${route}`;
}
