import { MessageCircle, PackagePlus, ShoppingCart } from "lucide-react";
import { go } from "../../lib/router.js";

const shortcuts = [
  { route: "admin", icon: PackagePlus, title: "Products", text: "Add items, update pricing, edit product images, and manage inventory." },
  { route: "orders", icon: ShoppingCart, title: "Orders", text: "Open the separate orders page to review purchases and update order status." },
  { route: "chats", icon: MessageCircle, title: "Chats", text: "Open customer conversations on the dedicated support page." }
];

export default function AdminShortcuts() {
  return (
    <div className="admin-card-grid">
      {shortcuts.map(({ route, icon: Icon, title, text }) => (
        <button className="admin-action-card" type="button" key={title} onClick={() => go(route)}>
          <Icon size={24} />
          <strong>{title}</strong>
          <span>{text}</span>
        </button>
      ))}
    </div>
  );
}
