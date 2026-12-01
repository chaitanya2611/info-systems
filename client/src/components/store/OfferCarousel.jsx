import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { fallbackCarouselSlide } from "../../lib/constants.js";
import ProductVisual from "../common/ProductVisual.jsx";

const AUTOPLAY_MS = 5200;

export default function OfferCarousel({ slides }) {
  const activeSlides = slides.length ? slides : [fallbackCarouselSlide];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = activeSlides[activeIndex] || activeSlides[0];

  useEffect(() => {
    if (activeSlides.length <= 1) return undefined;
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % activeSlides.length), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [activeSlides.length]);

  useEffect(() => {
    setActiveIndex(0);
  }, [slides]);

  function move(step) {
    setActiveIndex((index) => (index + step + activeSlides.length) % activeSlides.length);
  }

  return (
    <section className="offer-carousel" aria-label="Exclusive products and offers">
      <div className="offer-copy">
        <p className="eyebrow">{activeSlide.eyebrow || "Exclusive offer"}</p>
        <h1>{activeSlide.title}</h1>
        <p>{activeSlide.body}</p>
        {activeSlide.badge && <div className="offer-meta"><span>{activeSlide.badge}</span></div>}
        <div className="hero-actions">
          <a className="primary-btn" href={activeSlide.buttonRoute || "#products"}><ShoppingCart size={18} /> {activeSlide.buttonLabel || "Shop now"}</a>
        </div>
      </div>
      <div className="offer-media">
        {activeSlide.image ? <img src={activeSlide.image} alt="" /> : <ProductVisual image="" />}
        <div className="offer-controls" aria-label="Carousel controls">
          <button className="icon-btn" type="button" aria-label="Previous offer" onClick={() => move(-1)}><ChevronLeft size={18} /></button>
          <div className="offer-dots">
            {activeSlides.map((slide, index) => (
              <button key={slide._id || slide.title || index} type="button" className={index === activeIndex ? "active" : ""} aria-label={`Show offer ${index + 1}`} onClick={() => setActiveIndex(index)} />
            ))}
          </div>
          <button className="icon-btn" type="button" aria-label="Next offer" onClick={() => move(1)}><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}
