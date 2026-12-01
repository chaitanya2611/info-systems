import { money } from "../../lib/format.js";
import { orderStatuses } from "../../lib/constants.js";

export default function OrderList({ orders, admin, onUpdate, onSelectOrder }) {
  if (!orders.length) return <div className="empty-state">No orders yet.</div>;
  return (
    <div className="orders-list">
      {orders.map((order) => (
        <article className="order-card clickable-card" key={order._id} role="button" tabIndex={0} onClick={() => onSelectOrder(order)} onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelectOrder(order);
          }
        }}>
          <div className="order-meta"><strong>{admin ? order.customerName : `Order ${order._id.slice(-8)}`}</strong><span className="tag">{order.status}</span></div>
          <p>{order.items.map((item) => `${item.quantity}x ${item.name}`).join(", ")}</p>
          <div className="order-meta"><span>{new Date(order.createdAt).toLocaleString()}</span><strong>{money(order.total)}</strong></div>
          {admin && (
            <div className="form-actions">
              <select defaultValue={order.status} onClick={(event) => event.stopPropagation()} onChange={(event) => onUpdate(order._id, event.target.value)}>
                {orderStatuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
