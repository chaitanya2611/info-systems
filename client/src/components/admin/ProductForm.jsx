import { ImagePlus, PackagePlus } from "lucide-react";
import { emptyProduct, productCategories } from "../../lib/constants.js";
import { editableImagePath } from "../../lib/images.js";
import ProductVisual from "../common/ProductVisual.jsx";

export default function ProductForm({ productForm, setProductForm, editingId, setEditingId, saveProduct, handleImageUpload, deleteProductImage }) {
  const setField = (field) => (event) => setProductForm({ ...productForm, [field]: event.target.value });

  function resetForm() {
    setProductForm(emptyProduct);
    setEditingId("");
  }

  return (
    <form className="panel admin-form" onSubmit={saveProduct}>
      <div className="panel-heading"><h3>{editingId ? "Edit product" : "Add product"}</h3><PackagePlus size={22} /></div>
      <label>Product name<input value={productForm.name} onChange={setField("name")} required /></label>
      <label>Category<select value={productForm.category} onChange={setField("category")}>{productCategories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <div className="form-row three-fields">
        <label>MRP<input type="number" value={productForm.mrp || ""} min="1" step="0.01" onChange={setField("mrp")} required /></label>
        <label>Selling price<input type="number" value={productForm.price} min="1" step="0.01" onChange={setField("price")} required /></label>
        <label>Stock<input type="number" value={productForm.stock} min="0" step="1" onChange={setField("stock")} required /></label>
      </div>
      <label>Image path<input value={editableImagePath(productForm.image)} placeholder="/uploads/products/example.jpg" onChange={(e) => setProductForm({ ...productForm, image: e.target.value, imagePublicId: "" })} /></label>
      <label>Upload product image<input type="file" accept="image/*" onChange={handleImageUpload} /></label>
      <div className="image-preview">
        <ProductVisual image={productForm.image} />
        <button className="ghost-btn full remove-image-btn" type="button" onClick={deleteProductImage} disabled={!productForm.image && !productForm.imagePublicId}>Remove image</button>
      </div>
      <label>Description<textarea value={productForm.description} onChange={setField("description")} required /></label>
      <div className="form-actions">
        <button className="primary-btn" type="submit"><ImagePlus size={17} /> Save</button>
        <button className="ghost-btn" type="button" onClick={resetForm}>Reset</button>
      </div>
    </form>
  );
}
