import { Boxes } from "lucide-react";
import { money } from "../../lib/format.js";
import ProductVisual from "../common/ProductVisual.jsx";

export default function InventoryGrid({ products, onEdit, onDelete }) {
  return (
    <div className="panel">
      <div className="panel-heading"><h3>Inventory</h3><Boxes size={22} /></div>
      <div className="admin-inventory-grid">
        {products.map((product) => (
          <article className="admin-inventory-card" key={product._id}>
            <ProductVisual image={product.image} />
            <div className="admin-inventory-body">
              <div className="product-meta">
                <span className="tag">{product.category}</span>
              </div>
              <div>
                <strong>{product.name}</strong>
                <p>{product.description}</p>
              </div>
              <div className="inventory-insights">
                <div><span>MRP</span><strong>{money(product.mrp || product.price)}</strong></div>
                <div><span>Selling</span><strong>{money(product.price)}</strong></div>
                <div><span>Stock</span><strong>{product.stock}</strong></div>
              </div>
              <div className="form-actions">
                <button className="ghost-btn compact" onClick={() => onEdit(product)}>Edit</button>
                <button className="ghost-btn compact danger-btn" onClick={() => onDelete(product._id)}>Delete</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
