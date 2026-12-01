import { money } from "../lib/format.js";
import AdminShortcuts from "../components/admin/AdminShortcuts.jsx";
import CarouselManager from "../components/admin/CarouselManager.jsx";
import InventoryGrid from "../components/admin/InventoryGrid.jsx";
import ProductForm from "../components/admin/ProductForm.jsx";
import LoginRequired from "../components/common/LoginRequired.jsx";
import Metric from "../components/common/Metric.jsx";

export default function AdminPage({ user, summary, products, carousel, product }) {
  if (user?.role !== "admin") {
    return <LoginRequired title="Admin login required" message="Login with the admin account to access the dashboard." />;
  }

  function editProduct(item) {
    product.setEditingId(item._id);
    product.setProductForm({ ...item });
  }

  return (
    <section className="content-section admin-section">
      <div className="metrics">
        <Metric label="Revenue" value={money(summary?.revenue)} />
        <Metric label="Orders" value={summary?.orders || 0} />
        <Metric label="Products" value={summary?.products || 0} />
        <Metric label="Customers" value={summary?.customers || 0} />
      </div>
      <AdminShortcuts />
      <CarouselManager {...carousel} />
      <div className="admin-layout">
        <ProductForm {...product} />
        <InventoryGrid products={products} onEdit={editProduct} onDelete={product.deleteProduct} />
      </div>
    </section>
  );
}
