import { ImagePlus } from "lucide-react";
import { emptyCarouselSlide } from "../../lib/constants.js";
import { editableImagePath } from "../../lib/images.js";
import ProductVisual from "../common/ProductVisual.jsx";

export default function CarouselManager({ carouselSlides, slideForm, setSlideForm, editingSlideId, setEditingSlideId, saveCarouselSlide, deleteCarouselSlide, handleCarouselImageUpload, deleteCarouselImage }) {
  const setField = (field) => (event) => setSlideForm({ ...slideForm, [field]: event.target.value });

  function resetForm() {
    setSlideForm(emptyCarouselSlide);
    setEditingSlideId("");
  }

  function editSlide(slide) {
    setEditingSlideId(slide._id);
    setSlideForm({ ...emptyCarouselSlide, ...slide });
  }

  return (
    <div className="panel carousel-admin-panel">
      <div className="panel-heading"><h3>{editingSlideId ? "Edit carousel offer" : "Add carousel offer"}</h3><ImagePlus size={22} /></div>
      <div className="carousel-admin-layout">
        <form className="carousel-form" onSubmit={saveCarouselSlide}>
          <div className="form-row">
            <label>Eyebrow<input value={slideForm.eyebrow} onChange={setField("eyebrow")} /></label>
            <label>Badge<input value={slideForm.badge} onChange={setField("badge")} /></label>
          </div>
          <label>Title<input value={slideForm.title} onChange={setField("title")} required /></label>
          <label>Description<textarea value={slideForm.body} onChange={setField("body")} required /></label>
          <div className="form-row three-fields">
            <label>Button text<input value={slideForm.buttonLabel} onChange={setField("buttonLabel")} /></label>
            <label>Button link<input value={slideForm.buttonRoute} onChange={setField("buttonRoute")} placeholder="#products" /></label>
            <label>Order<input type="number" value={slideForm.sortOrder} onChange={setField("sortOrder")} /></label>
          </div>
          <label>Image path<input value={editableImagePath(slideForm.image)} placeholder="https://... or /uploads/products/..." onChange={(e) => setSlideForm({ ...slideForm, image: e.target.value, imagePublicId: "" })} /></label>
          <label>Upload carousel image<input type="file" accept="image/*" onChange={handleCarouselImageUpload} /></label>
          <label className="toggle-row"><input type="checkbox" checked={slideForm.active} onChange={(e) => setSlideForm({ ...slideForm, active: e.target.checked })} /> Show in store carousel</label>
          <div className="image-preview carousel-preview">
            {slideForm.image ? <img src={slideForm.image} alt="" /> : <ProductVisual image="" />}
            <button className="ghost-btn full remove-image-btn" type="button" onClick={deleteCarouselImage} disabled={!slideForm.image && !slideForm.imagePublicId}>Remove image</button>
          </div>
          <div className="form-actions">
            <button className="primary-btn" type="submit"><ImagePlus size={17} /> Save offer</button>
            <button className="ghost-btn" type="button" onClick={resetForm}>Reset</button>
          </div>
        </form>
        <div className="carousel-slide-list">
          {carouselSlides.length ? carouselSlides.map((slide) => (
            <article className="carousel-slide-card" key={slide._id}>
              {slide.image ? <img src={slide.image} alt="" /> : <ProductVisual image="" />}
              <div>
                <span className="tag">{slide.active ? "Visible" : "Hidden"}</span>
                <strong>{slide.title}</strong>
                <p>{slide.body}</p>
                <div className="form-actions">
                  <button className="ghost-btn compact" type="button" onClick={() => editSlide(slide)}>Edit</button>
                  <button className="ghost-btn compact danger-btn" type="button" onClick={() => deleteCarouselSlide(slide._id)}>Delete</button>
                </div>
              </div>
            </article>
          )) : <div className="empty-state">No carousel offers yet.</div>}
        </div>
      </div>
    </div>
  );
}
