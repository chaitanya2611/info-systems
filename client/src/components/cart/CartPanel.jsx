import { CheckCircle2, Minus, Plus, ShoppingCart, X } from "lucide-react";
import { money } from "../../lib/format.js";

export default function CartPanel({ cartLines, cartTotal, cart, setCart, addToCart, checkout }) {
  function decrease(productId) {
    setCart(cart.map((row) => (row.productId === productId ? { ...row, quantity: Math.max(1, row.quantity - 1) } : row)));
  }

  function remove(productId) {
    setCart(cart.filter((row) => row.productId !== productId));
  }

  return (
    <section className="panel cart-panel">
      <div className="panel-heading"><h2>Cart</h2><ShoppingCart size={22} /></div>
      <div className="cart-items">
        {cartLines.length ? cartLines.map((item) => (
          <div className="cart-item" key={item.productId}>
            <div className="cart-row"><strong>{item.product.name}</strong><span>{money(item.product.price * item.quantity)}</span></div>
            <div className="quantity-controls">
              <button className="icon-btn" aria-label={`Decrease ${item.product.name}`} onClick={() => decrease(item.productId)}><Minus size={16} /></button>
              <strong>{item.quantity}</strong>
              <button className="icon-btn" aria-label={`Increase ${item.product.name}`} onClick={() => addToCart(item.product)}><Plus size={16} /></button>
              <button className="icon-btn" aria-label={`Remove ${item.product.name}`} onClick={() => remove(item.productId)}><X size={16} /></button>
            </div>
          </div>
        )) : <div className="empty-state">Your cart is empty.</div>}
      </div>
      <div className="cart-total"><span>Total</span><strong>{money(cartTotal)}</strong></div>
      <button className="primary-btn full" disabled={!cartLines.length} onClick={checkout}><CheckCircle2 size={18} /> Checkout</button>
    </section>
  );
}
