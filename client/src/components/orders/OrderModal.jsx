import { X } from "lucide-react";
import { money } from "../../lib/format.js";

export default function OrderModal({ order, admin, onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section className="order-modal" role="dialog" aria-modal="true" aria-labelledby="order-modal-title" onClick={(event) => event.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{admin ? order.customerEmail : "Order details"}</p>
            <h2 id="order-modal-title">{admin ? order.customerName : `Order ${order._id.slice(-8)}`}</h2>
          </div>
          <button className="icon-btn" aria-label="Close order details" onClick={onClose}><X size={18} /></button>
        </div>
        <div className="order-modal-summary">
          <div><span>Status</span><strong>{order.status}</strong></div>
          <div><span>Total</span><strong>{money(order.total)}</strong></div>
          <div><span>Placed</span><strong>{new Date(order.createdAt).toLocaleString()}</strong></div>
        </div>
        <div className="order-line-items">
          {order.items.map((item) => (
            <div className="order-line-item" key={`${order._id}-${item.name}`}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.quantity} x {money(item.price)}</span>
              </div>
              <strong>{money(item.price * item.quantity)}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
