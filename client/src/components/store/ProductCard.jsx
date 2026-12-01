import { ShoppingCart } from "lucide-react";
import { money } from "../../lib/format.js";
import ProductVisual from "../common/ProductVisual.jsx";

export default function ProductCard({ product, addToCart }) {
  return (
    <article className="product-card shelf-card">
      <ProductVisual image={product.image} />
      <div className="product-body">
        <div className="product-meta"><span className="tag">{product.category}</span></div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-buy-row">
          <div className="price-block">
            <span className="price">{money(product.price)}</span>
            {!!product.mrp && <span className="mrp"><s>{money(product.mrp)}</s></span>}
          </div>
          <button className="primary-btn compact" disabled={!product.stock} onClick={() => addToCart(product)}><ShoppingCart size={16} /> Add</button>
        </div>
      </div>
    </article>
  );
}
