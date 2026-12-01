import { isImageUrl } from "../../lib/images.js";

export default function ProductVisual({ image }) {
  return (
    <div className="product-visual">
      {isImageUrl(image) ? <img className="product-image" src={image} alt="" /> : <div className="no-image">No image</div>}
    </div>
  );
}
