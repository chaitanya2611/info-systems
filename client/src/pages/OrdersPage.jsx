import { useState } from "react";
import { money } from "../lib/format.js";
import LoginRequired from "../components/common/LoginRequired.jsx";
import Metric from "../components/common/Metric.jsx";
import OrderList from "../components/orders/OrderList.jsx";
import OrderModal from "../components/orders/OrderModal.jsx";

export default function OrdersPage({ user, orders, updateOrder }) {
  const [selectedOrder, setSelectedOrder] = useState(null);
  if (!user) return <LoginRequired message="Please login to view your orders." />;

  const orderTotal = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const countByStatus = (status) => orders.filter((order) => order.status === status).length;
  const isAdmin = user.role === "admin";

  return (
    <section className="content-section">
      <div className="metrics order-metrics">
        <Metric label="Total value" value={money(orderTotal)} />
        <Metric label="Orders" value={orders.length} />
        <Metric label="Processing" value={countByStatus("Processing")} />
        <Metric label="Completed" value={countByStatus("Completed")} />
      </div>
      <OrderList orders={orders} admin={isAdmin} onUpdate={updateOrder} onSelectOrder={setSelectedOrder} />
      {selectedOrder && <OrderModal order={selectedOrder} admin={isAdmin} onClose={() => setSelectedOrder(null)} />}
    </section>
  );
}
