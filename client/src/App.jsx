import { useEffect, useMemo, useState } from "react";
import { api, deleteUploadedImage, uploadImageFile, validateImageFile } from "./lib/api.js";
import { CART_STORAGE_KEY, emptyAuth, emptyCarouselSlide, emptyProduct } from "./lib/constants.js";
import { getRoute, go } from "./lib/router.js";
import Header from "./components/layout/Header.jsx";
import Toast from "./components/common/Toast.jsx";
import StorePage from "./pages/StorePage.jsx";
import CartPage from "./pages/CartPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import ChatsPage from "./pages/ChatsPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";

const CHAT_REFRESH_MS = 3000;
const TOAST_MS = 2600;

export default function App() {
  // ---- State ----------------------------------------------------------
  const [route, setRoute] = useState(getRoute);
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]"));

  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState(null);

  const [chatThreads, setChatThreads] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const [auth, setAuth] = useState(emptyAuth);

  const [productForm, setProductForm] = useState(emptyProduct);
  const [editingId, setEditingId] = useState("");

  const [carouselSlides, setCarouselSlides] = useState([]);
  const [slideForm, setSlideForm] = useState(emptyCarouselSlide);
  const [editingSlideId, setEditingSlideId] = useState("");

  // ---- Derived values -------------------------------------------------
  const categories = useMemo(() => ["All", ...new Set(products.map((product) => product.category))], [products]);
  const cartLines = cart.map((item) => ({ ...item, product: products.find((product) => product._id === item.productId) })).filter((item) => item.product);
  const cartTotal = cartLines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // ---- Effects --------------------------------------------------------
  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    loadProducts();
    loadCarouselSlides();
    api("/api/me").then((data) => setUser(data.user));
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) loadOrders();
    if (user?.role === "admin") loadAdmin();
    if (user) loadChats();
  }, [user]);

  useEffect(() => {
    if (route === "admin" && user?.role === "admin") loadAdmin();
    if (route === "orders" && user) loadOrders();
    if (route === "chats" && user) loadChats();
  }, [route]);

  // Poll chats while on a page that shows them.
  useEffect(() => {
    if (!user || !["admin", "chats"].includes(route)) return undefined;
    let cancelled = false;
    async function refreshChats() {
      try {
        const data = await api("/api/chats");
        if (!cancelled) applyChatData(data);
      } catch {
        // Keep the current chat visible if a background refresh misses.
      }
    }
    const refreshTimer = window.setInterval(refreshChats, CHAT_REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(refreshTimer);
    };
  }, [route, user]);

  // ---- Helpers --------------------------------------------------------
  function notify(text) {
    setMessage(text);
    window.setTimeout(() => setMessage(""), TOAST_MS);
  }

  function applyChatData(data) {
    if (user?.role === "admin") {
      setChatThreads(data.threads || []);
      setActiveChat((current) => {
        if (!current) return data.threads?.[0] || null;
        return data.threads?.find((thread) => thread.customer === current.customer) || current;
      });
    } else {
      setActiveChat(data.thread);
    }
  }

  // ---- Data loading ---------------------------------------------------
  async function loadProducts() {
    const data = await api("/api/products");
    setProducts(data.products);
  }

  async function loadCarouselSlides() {
    const data = await api("/api/carousel");
    setCarouselSlides(data.slides || []);
  }

  async function loadOrders() {
    const data = await api("/api/orders");
    setOrders(data.orders);
  }

  async function loadAdmin() {
    const [summaryData, orderData, chatData, carouselData] = await Promise.all([api("/api/admin/summary"), api("/api/orders"), api("/api/chats"), api("/api/admin/carousel")]);
    setSummary(summaryData.summary);
    setOrders(orderData.orders);
    setChatThreads(chatData.threads || []);
    setActiveChat((current) => current || chatData.threads?.[0] || null);
    setCarouselSlides(carouselData.slides || []);
  }

  async function loadChats() {
    applyChatData(await api("/api/chats"));
  }

  // ---- Auth -----------------------------------------------------------
  async function submitAuth(event, mode) {
    event.preventDefault();
    const path = mode === "login" ? "/api/login" : "/api/register";
    const body = mode === "login" ? { email: auth.email, password: auth.password } : auth;
    try {
      const data = await api(path, { method: "POST", body: JSON.stringify(body) });
      setUser(data.user);
      setAuth(emptyAuth);
      notify(`Signed in as ${data.user.name}`);
      go(data.user.role === "admin" ? "admin" : "store");
    } catch (error) {
      notify(error.message);
    }
  }

  async function logout() {
    await api("/api/logout", { method: "POST" });
    setUser(null);
    setOrders([]);
    setSummary(null);
    notify("Logged out");
    go("store");
  }

  // ---- Cart & orders --------------------------------------------------
  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === product._id);
      if (existing) {
        if (existing.quantity >= product.stock) return current;
        return current.map((item) => (item.productId === product._id ? { ...item, quantity: item.quantity + 1 } : item));
      }
      return [...current, { productId: product._id, quantity: 1 }];
    });
  }

  async function checkout() {
    if (!user) {
      notify("Login before checkout");
      return go("login");
    }
    try {
      await api("/api/orders", { method: "POST", body: JSON.stringify({ items: cart }) });
      setCart([]);
      await loadProducts();
      await loadOrders();
      if (user.role === "admin") await loadAdmin();
      notify("Order placed");
      go("orders");
    } catch (error) {
      notify(error.message);
    }
  }

  async function updateOrder(id, status) {
    await api(`/api/admin/orders/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
    await loadAdmin();
    notify("Order updated");
  }

  // ---- Chat -----------------------------------------------------------
  async function sendChatMessage(customerId, body) {
    const data = await api(`/api/chats/${customerId}/messages`, { method: "POST", body: JSON.stringify({ body }) });
    setActiveChat(data.thread);
    if (user?.role === "admin") {
      setChatThreads((threads) => {
        const others = threads.filter((thread) => thread.customer !== data.thread.customer);
        return [data.thread, ...others];
      });
    }
    notify("Message sent");
  }

  // ---- Admin: products ------------------------------------------------
  async function refreshProductsAndAdmin() {
    await loadProducts();
    await loadAdmin();
  }

  async function saveProduct(event) {
    event.preventDefault();
    const path = editingId ? `/api/admin/products/${editingId}` : "/api/admin/products";
    const method = editingId ? "PUT" : "POST";
    try {
      await api(path, { method, body: JSON.stringify(productForm) });
      setProductForm(emptyProduct);
      setEditingId("");
      await refreshProductsAndAdmin();
      notify("Product saved");
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;
    await api(`/api/admin/products/${id}`, { method: "DELETE" });
    await refreshProductsAndAdmin();
    notify("Product deleted");
  }

  /** Update the product form's image and, if editing an existing product, save it straight away. */
  async function applyProductImage(nextProduct, savedMessage, unsavedMessage) {
    setProductForm(nextProduct);
    if (editingId) {
      await api(`/api/admin/products/${editingId}`, { method: "PUT", body: JSON.stringify(nextProduct) });
      await refreshProductsAndAdmin();
      notify(savedMessage);
    } else {
      notify(unsavedMessage);
    }
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const invalid = validateImageFile(file);
    if (invalid) return notify(invalid);
    try {
      const data = await uploadImageFile(file);
      await applyProductImage({ ...productForm, image: data.imageUrl, imagePublicId: data.publicId }, "Image uploaded and saved", "Image uploaded. Save product to publish it.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteProductImage() {
    try {
      if (productForm.imagePublicId) await deleteUploadedImage(productForm.imagePublicId);
      await applyProductImage({ ...productForm, image: "", imagePublicId: "" }, "Product image removed and saved", "Product image removed");
    } catch (error) {
      notify(error.message);
    }
  }

  // ---- Admin: carousel ------------------------------------------------
  async function refreshCarousel() {
    await loadAdmin();
    await loadCarouselSlides();
  }

  async function saveCarouselSlide(event) {
    event.preventDefault();
    const path = editingSlideId ? `/api/admin/carousel/${editingSlideId}` : "/api/admin/carousel";
    const method = editingSlideId ? "PUT" : "POST";
    try {
      await api(path, { method, body: JSON.stringify(slideForm) });
      setSlideForm(emptyCarouselSlide);
      setEditingSlideId("");
      await refreshCarousel();
      notify("Carousel saved");
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteCarouselSlide(id) {
    if (!confirm("Delete this carousel slide?")) return;
    await api(`/api/admin/carousel/${id}`, { method: "DELETE" });
    await refreshCarousel();
    notify("Carousel slide deleted");
  }

  /** Update the slide form's image and, if editing an existing slide, save it straight away. */
  async function applySlideImage(nextSlide, savedMessage, unsavedMessage) {
    setSlideForm(nextSlide);
    if (editingSlideId) {
      await api(`/api/admin/carousel/${editingSlideId}`, { method: "PUT", body: JSON.stringify(nextSlide) });
      await refreshCarousel();
      notify(savedMessage);
    } else {
      notify(unsavedMessage);
    }
  }

  async function handleCarouselImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const invalid = validateImageFile(file);
    if (invalid) return notify(invalid);
    try {
      const data = await uploadImageFile(file);
      await applySlideImage({ ...slideForm, image: data.imageUrl, imagePublicId: data.publicId }, "Carousel image uploaded and saved", "Carousel image uploaded. Save slide to publish it.");
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteCarouselImage() {
    try {
      if (slideForm.imagePublicId) await deleteUploadedImage(slideForm.imagePublicId);
      await applySlideImage({ ...slideForm, image: "", imagePublicId: "" }, "Carousel image removed and saved", "Carousel image removed");
    } catch (error) {
      notify(error.message);
    }
  }

  // ---- Render ---------------------------------------------------------
  const cartProps = { cartLines, cartTotal, cart, setCart, addToCart, checkout };

  return (
    <>
      <Header user={user} route={route} logout={logout} cartCount={cartCount} />
      <main>
        {route === "store" && <StorePage products={products} carouselSlides={carouselSlides} categories={categories} category={category} setCategory={setCategory} addToCart={addToCart} />}
        {route === "cart" && <CartPage {...cartProps} />}
        {route === "login" && <AuthPage mode="login" auth={auth} setAuth={setAuth} submitAuth={submitAuth} />}
        {route === "signup" && <AuthPage mode="signup" auth={auth} setAuth={setAuth} submitAuth={submitAuth} />}
        {route === "orders" && <OrdersPage user={user} orders={orders} updateOrder={updateOrder} />}
        {route === "chats" && <ChatsPage user={user} activeChat={activeChat} chatThreads={chatThreads} setActiveChat={setActiveChat} sendChatMessage={sendChatMessage} />}
        {route === "admin" && (
          <AdminPage
            user={user}
            summary={summary}
            products={products}
            product={{ productForm, setProductForm, editingId, setEditingId, saveProduct, deleteProduct, handleImageUpload, deleteProductImage }}
            carousel={{ carouselSlides, slideForm, setSlideForm, editingSlideId, setEditingSlideId, saveCarouselSlide, deleteCarouselSlide, handleCarouselImageUpload, deleteCarouselImage }}
          />
        )}
      </main>
      <Toast message={message} />
    </>
  );
}
